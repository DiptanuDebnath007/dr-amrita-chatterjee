import React, { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface HeroSilkCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

/**
 * Custom GLSL Silk Shader combining React Bits' interactive cursor-turning satin
 * folds + calm click-ripple wave with warm clinical-editorial ivory/blush/gold shading.
 */
const silkVertexShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uScroll;
  uniform vec2 uClickPos;
  uniform float uClickTime;
  varying vec2 vUv;
  varying float vElevation;
  varying vec3 vNormalPos;

  void main() {
    vUv = uv;
    vec3 pos = position;

    // Flowing satin folds turning organically toward the pointer
    float wave1 = sin(pos.x * 0.42 + uTime * 0.36 + uPointer.x * 0.58) * 0.48;
    float wave2 = cos(pos.y * 0.52 - uTime * 0.28 + uPointer.y * 0.44) * 0.38;
    float wave3 = sin((pos.x * 0.28 + pos.y * 0.32) + uTime * 0.24 + uScroll * 2.4) * 0.34;
    float fold  = sin(pos.x * 0.19 - pos.y * 0.23 + uScroll * 1.65) * 0.46;

    // Calm radial silk ripple on click (decays gracefully over 2.4 seconds)
    float elapsed = uTime - uClickTime;
    float ripple = 0.0;
    if (elapsed > 0.0 && elapsed < 2.6) {
      float dist = distance(uv, uClickPos);
      float envelope = exp(-elapsed * 1.6) * exp(-dist * 3.8);
      ripple = sin(dist * 24.0 - elapsed * 9.0) * envelope * 0.48;
    }

    float elevation = (wave1 + wave2 + wave3 + fold) * 0.58 + ripple;
    pos.z += elevation;
    pos.y += uScroll * 0.65;

    vElevation = elevation;
    vNormalPos = normalize(vec3(
      -cos(pos.x * 0.42 + uTime * 0.36 + uPointer.x * 0.58) * 0.25,
      sin(pos.y * 0.52 - uTime * 0.28 + uPointer.y * 0.44) * 0.22,
      1.0
    ));

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const silkFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uPointer;
  varying vec2 vUv;
  varying float vElevation;
  varying vec3 vNormalPos;

  void main() {
    // Strictly warm clinical-editorial silk palette
    vec3 ivory      = vec3(0.980, 0.965, 0.945); // #FAF6F1
    vec3 blush      = vec3(0.969, 0.925, 0.914); // #F7ECE9
    vec3 warmStone  = vec3(0.929, 0.898, 0.863); // #EDE5DC
    vec3 roseDust   = vec3(0.914, 0.824, 0.808); // muted terracotta-blush shadow
    vec3 amberSheen = vec3(0.885, 0.775, 0.618); // warm champagne satin highlight

    float crest = smoothstep(-0.78, 0.88, vElevation);
    float diagonalGrad = smoothstep(0.05, 0.95, vUv.x * 0.68 + vUv.y * 0.32);

    vec3 color = mix(ivory, blush, diagonalGrad * 0.86);
    color = mix(color, warmStone, (1.0 - crest) * 0.36);
    color = mix(color, roseDust, smoothstep(0.30, 0.88, crest) * (0.30 + 0.14 * vUv.x));

    // Dynamic pointer-aligned anisotropic satin rim sheen
    vec3 lightDir = normalize(vec3(0.35 + uPointer.x * 0.35, 0.4 + uPointer.y * 0.3, 0.85));
    float spec = pow(max(dot(vNormalPos, lightDir), 0.0), 5.0);
    float fresnel = pow(1.0 - clamp(dot(vNormalPos, vec3(0.0, 0.0, 1.0)), 0.0, 1.0), 2.1);
    color = mix(color, amberSheen, clamp(fresnel * 0.38 + spec * 0.14, 0.0, 0.46));

    // Keep left editorial headline column crisp and calm for WCAG AAA contrast
    float leftCalmMask = smoothstep(0.0, 0.44, vUv.x);
    color = mix(ivory, color, 0.34 + leftCalmMask * 0.66);

    float edgeX = smoothstep(0.0, 0.12, vUv.x) * smoothstep(1.0, 0.88, vUv.x);
    float edgeY = smoothstep(0.0, 0.14, vUv.y) * smoothstep(1.0, 0.86, vUv.y);
    float alpha = clamp(edgeX * edgeY * (0.88 - uScroll * 0.12), 0.0, 0.94);

    gl_FragColor = vec4(color, alpha);
  }
`;

interface SilkSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  clickEventRef: React.MutableRefObject<{ x: number; y: number; pending: boolean }>;
}

const SilkAndCeramicScene: React.FC<SilkSceneProps> = ({
  scrollProgressRef,
  reducedMotion,
  pointerRef,
  clickEventRef,
}) => {
  const { camera } = useThree();
  const silkMatRef = useRef<THREE.ShaderMaterial>(null);
  const sculptureGroupRef = useRef<THREE.Group>(null);
  const accentRingRef = useRef<THREE.Mesh>(null);
  const glassOrbRef = useRef<THREE.Mesh>(null);
  const motesRef = useRef<THREE.Points>(null);
  const smoothPointer = useRef(new THREE.Vector2(0, 0));

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 },
      uClickPos: { value: new THREE.Vector2(0.5, 0.5) },
      uClickTime: { value: -10 },
    }),
    []
  );

  // 42 subtle champagne-amber editorial dust motes (ultra-lightweight Points geometry)
  const motePositions = useMemo(() => {
    const count = 42;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic golden-angle spatial scatter (no flicker or random jumps)
      const angle = i * 2.39996;
      const radius = 1.6 + (i % 7) * 0.62;
      arr[i * 3] = Math.cos(angle) * radius + 1.4;
      arr[i * 3 + 1] = ((i / count) - 0.5) * 6.5;
      arr[i * 3 + 2] = -1.2 + Math.sin(angle * 1.7) * 1.4;
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const scroll = scrollProgressRef.current;

    smoothPointer.current.x = THREE.MathUtils.lerp(
      smoothPointer.current.x,
      pointerRef.current.x,
      0.045
    );
    smoothPointer.current.y = THREE.MathUtils.lerp(
      smoothPointer.current.y,
      pointerRef.current.y,
      0.045
    );

    if (silkMatRef.current) {
      if (!reducedMotion) {
        silkMatRef.current.uniforms.uTime.value += dt * 0.9;
      }
      if (clickEventRef.current.pending) {
        silkMatRef.current.uniforms.uClickPos.value.set(
          clickEventRef.current.x,
          clickEventRef.current.y
        );
        silkMatRef.current.uniforms.uClickTime.value =
          silkMatRef.current.uniforms.uTime.value;
        clickEventRef.current.pending = false;
      }
      silkMatRef.current.uniforms.uPointer.value.copy(smoothPointer.current);
      silkMatRef.current.uniforms.uScroll.value = THREE.MathUtils.lerp(
        silkMatRef.current.uniforms.uScroll.value,
        scroll,
        0.08
      );
    }

    const t = reducedMotion ? 0 : state.clock.elapsedTime;

    if (sculptureGroupRef.current) {
      sculptureGroupRef.current.rotation.y =
        0.35 + t * 0.1 + smoothPointer.current.x * 0.2 + scroll * 0.6;
      sculptureGroupRef.current.rotation.x =
        0.22 + Math.sin(t * 0.26) * 0.07 - smoothPointer.current.y * 0.14 + scroll * 0.28;
      sculptureGroupRef.current.position.y =
        0.35 + Math.sin(t * 0.42) * 0.14 - scroll * 0.85;
    }

    if (accentRingRef.current) {
      accentRingRef.current.rotation.z = -0.35 - t * 0.07 + scroll * 0.45;
      accentRingRef.current.rotation.x = 1.05 + smoothPointer.current.y * 0.12;
    }

    if (glassOrbRef.current) {
      glassOrbRef.current.position.x = -3.45 + smoothPointer.current.x * 0.22;
      glassOrbRef.current.position.y =
        -1.95 + Math.cos(t * 0.45) * 0.14 - scroll * 0.45;
      glassOrbRef.current.rotation.y = t * 0.16;
    }

    if (motesRef.current) {
      motesRef.current.rotation.y = t * 0.025 + smoothPointer.current.x * 0.06;
      motesRef.current.position.y = -scroll * 0.55;
    }

    // Smooth cinematic camera glide
    const targetCamX = smoothPointer.current.x * 0.3;
    const targetCamY = smoothPointer.current.y * 0.2 - scroll * 0.56;
    const targetCamZ = 6.8 - scroll * 0.78;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.05);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.06);
    camera.lookAt(0.3, -scroll * 0.22, 0);
  });

  return (
    <>
      <color attach="background" args={['#FAF6F1']} />

      {/* Warm Three.js studio lighting rig */}
      <ambientLight intensity={1.12} color="#FFF8F1" />
      <directionalLight position={[5, 6, 6]} intensity={1.25} color="#FFF5E8" />
      <directionalLight position={[-6, -3, 4]} intensity={0.6} color="#F5DDD7" />
      <pointLight position={[3.5, 2.2, 2.8]} intensity={0.85} color="#E6C296" distance={14} />

      {/* Interactive click-ripple warm silk organza backdrop */}
      <mesh position={[0.4, 0.1, -1.85]} rotation={[-0.14, -0.08, -0.05]}>
        <planeGeometry args={[17, 11, 64, 48]} />
        <shaderMaterial
          ref={silkMatRef}
          vertexShader={silkVertexShader}
          fragmentShader={silkFragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Organic porcelain-ceramic sculptural ribbon + amber orbital meridian */}
      <group ref={sculptureGroupRef} position={[3.15, 0.35, -0.35]} scale={0.94}>
        <mesh>
          <torusKnotGeometry args={[1.18, 0.25, 116, 24, 2, 3]} />
          <meshPhysicalMaterial
            color="#F5E7E2"
            roughness={0.36}
            metalness={0.02}
            clearcoat={0.35}
            clearcoatRoughness={0.28}
            sheen={0.9}
            sheenRoughness={0.42}
            sheenColor="#FAF6F1"
            transparent
            opacity={0.84}
          />
        </mesh>

        <mesh ref={accentRingRef} position={[-0.25, -0.1, 0.2]}>
          <torusGeometry args={[1.94, 0.017, 16, 96]} />
          <meshStandardMaterial
            color="#C88A2E"
            roughness={0.34}
            metalness={0.55}
            transparent
            opacity={0.58}
          />
        </mesh>
      </group>

      {/* Three.js physical refractive frosted-glass ceramic droplet in lower periphery */}
      <mesh ref={glassOrbRef} position={[-3.45, -1.95, -0.9]}>
        <icosahedronGeometry args={[0.82, 4]} />
        <meshPhysicalMaterial
          color="#FAF2EC"
          transmission={0.72}
          thickness={1.4}
          ior={1.38}
          roughness={0.24}
          clearcoat={0.4}
          attenuationColor="#E7CFC6"
          attenuationDistance={2.2}
        />
      </mesh>

      {/* Subtle warm champagne atmospheric dust motes */}
      <points ref={motesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={motePositions.length / 3}
            array={motePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#C88A2E"
          size={0.055}
          sizeAttenuation
          transparent
          opacity={0.42}
          depthWrite={false}
        />
      </points>
    </>
  );
};

/** Graceful zero-jank 2D editorial fallback for non-WebGL or low-power devices */
const EditorialFallbackCanvas: React.FC = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 overflow-hidden bg-[#FAF6F1]"
  >
    <div
      className="absolute -right-24 -top-20 h-[560px] w-[560px] rounded-full opacity-75"
      style={{
        background:
          'radial-gradient(circle at 38% 40%, #F7ECE9 0%, #EDE5DC 48%, rgba(250,246,241,0) 74%)',
      }}
    />
    <div
      className="absolute -bottom-32 -left-24 h-[480px] w-[480px] rounded-full opacity-65"
      style={{
        background:
          'radial-gradient(circle at 50% 50%, #F4E6E1 0%, rgba(250,246,241,0) 72%)',
      }}
    />
    <svg
      className="absolute right-0 top-0 h-full w-full max-w-4xl opacity-35"
      viewBox="0 0 900 720"
      fill="none"
    >
      <path
        d="M120 680 C 320 480, 480 610, 680 340 C 780 200, 840 120, 920 60"
        stroke="#C88A2E"
        strokeWidth="1"
        strokeOpacity="0.45"
      />
      <path
        d="M220 710 C 420 510, 560 640, 740 370 C 820 250, 870 180, 940 120"
        stroke="#6D1D34"
        strokeWidth="0.75"
        strokeOpacity="0.2"
      />
    </svg>
  </div>
);

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const cores = navigator.hardwareConcurrency;
    if (typeof cores === 'number' && cores <= 2) {
      return false;
    }
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { powerPreference: 'low-power' }) ||
      canvas.getContext('webgl', { powerPreference: 'low-power' });
    return Boolean(gl);
  } catch {
    return false;
  }
}

export const HeroSilkCanvas: React.FC<HeroSilkCanvasProps> = ({
  scrollProgressRef,
  reducedMotion,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const clickEventRef = useRef({ x: 0.5, y: 0.5, pending: false });
  const [isVisible, setIsVisible] = useState(true);
  const [webglReady, setWebglReady] = useState<boolean>(() => detectWebGLSupport());
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setIsVisible(entry.isIntersecting);
      },
      { rootMargin: '120px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (window.scrollY > window.innerHeight * 0.9) return;
      clickEventRef.current = {
        x: e.clientX / window.innerWidth,
        y: 1 - e.clientY / window.innerHeight,
        pending: true,
      };
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [reducedMotion]);

  useEffect(() => {
    setWebglReady(detectWebGLSupport());
  }, []);

  const showFallback = !webglReady || contextLost;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {showFallback ? (
        <EditorialFallbackCanvas />
      ) : (
        <WebGLErrorBoundary fallback={<EditorialFallbackCanvas />}>
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0, 6.8], fov: 38, near: 0.1, far: 40 }}
            frameloop={isVisible && !reducedMotion ? 'always' : 'demand'}
            gl={{
              antialias: true,
              alpha: false,
              powerPreference: 'high-performance',
            }}
            onCreated={({ gl }) => {
              const canvasEl = gl.domElement;
              canvasEl.addEventListener(
                'webglcontextlost',
                (event) => {
                  event.preventDefault();
                  setContextLost(true);
                },
                false
              );
            }}
          >
            <SilkAndCeramicScene
              scrollProgressRef={scrollProgressRef}
              reducedMotion={reducedMotion}
              pointerRef={pointerRef}
              clickEventRef={clickEventRef}
            />
          </Canvas>
        </WebGLErrorBoundary>
      )}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
        style={{
          background:
            'linear-gradient(to bottom, rgba(250, 246, 241, 0) 0%, rgba(250, 246, 241, 0.85) 68%, #FAF6F1 100%)',
        }}
      />
    </div>
  );
};
