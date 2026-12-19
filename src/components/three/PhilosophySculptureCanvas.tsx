import React, { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface PhilosophySculptureCanvasProps {
  activeIndex: number;
  reducedMotion: boolean;
  fallback: React.ReactNode;
}

const CHAPTER_CONFIG = [
  {
    coreColor: new THREE.Color('#F3DFD9'),
    attenuation: new THREE.Color('#E8CFC7'),
    coreScale: 0.94,
    ringSpread: 1.0,
    tiltX: 0.25,
    tiltZ: 0.18,
  },
  {
    coreColor: new THREE.Color('#E5BDC0'),
    attenuation: new THREE.Color('#DFB6BA'),
    coreScale: 1.06,
    ringSpread: 1.12,
    tiltX: 0.62,
    tiltZ: -0.26,
  },
  {
    coreColor: new THREE.Color('#B56C7D'),
    attenuation: new THREE.Color('#D39AA7'),
    coreScale: 1.14,
    ringSpread: 1.24,
    tiltX: -0.32,
    tiltZ: 0.42,
  },
];

interface SculptureRigProps {
  activeIndex: number;
  reducedMotion: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

const ChapterSculptureRig: React.FC<SculptureRigProps> = ({
  activeIndex,
  reducedMotion,
  pointerRef,
}) => {
  const outerGroupRef = useRef<THREE.Group>(null);
  const shellMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const coreMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const pearlRef = useRef<THREE.Mesh>(null);
  const goldBeadRef = useRef<THREE.Mesh>(null);
  const motesRef = useRef<THREE.Points>(null);

  // Delicate champagne-gold dust motes orbiting inside the arch
  const motePositions = useMemo(() => {
    const count = 34;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = i * 2.39996;
      const r = 1.25 + (i % 5) * 0.24;
      arr[i * 3] = Math.cos(a) * r;
      arr[i * 3 + 1] = ((i / count) - 0.5) * 3.1;
      arr[i * 3 + 2] = Math.sin(a) * r * 0.7;
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = reducedMotion ? 0 : state.clock.elapsedTime;
    const target = CHAPTER_CONFIG[activeIndex] ?? CHAPTER_CONFIG[0];

    if (outerGroupRef.current) {
      outerGroupRef.current.rotation.y += dt * (reducedMotion ? 0 : 0.26);
      outerGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        outerGroupRef.current.rotation.x,
        target.tiltX - pointerRef.current.y * 0.26,
        0.05
      );
      outerGroupRef.current.rotation.z = THREE.MathUtils.lerp(
        outerGroupRef.current.rotation.z,
        target.tiltZ + pointerRef.current.x * 0.22,
        0.05
      );
      outerGroupRef.current.position.y = Math.sin(t * 0.72) * 0.09;
    }

    if (shellMatRef.current) {
      shellMatRef.current.attenuationColor.lerp(target.attenuation, 0.05);
    }

    if (innerCoreRef.current) {
      const nextScale = THREE.MathUtils.lerp(
        innerCoreRef.current.scale.x,
        target.coreScale,
        0.05
      );
      innerCoreRef.current.scale.setScalar(nextScale);
      innerCoreRef.current.rotation.y = -t * 0.2;
    }

    if (coreMatRef.current) {
      coreMatRef.current.color.lerp(target.coreColor, 0.05);
    }

    if (ringARef.current) {
      const s = THREE.MathUtils.lerp(ringARef.current.scale.x, target.ringSpread, 0.05);
      ringARef.current.scale.setScalar(s);
      ringARef.current.rotation.x = 1.15 + t * 0.16;
      ringARef.current.rotation.y = activeIndex * 0.55 + t * 0.12;
    }

    if (ringBRef.current) {
      const s = THREE.MathUtils.lerp(
        ringBRef.current.scale.x,
        target.ringSpread * 0.94,
        0.05
      );
      ringBRef.current.scale.setScalar(s);
      ringBRef.current.rotation.x = -0.85 - t * 0.14;
      ringBRef.current.rotation.z = 0.65 + activeIndex * 0.45;
    }

    if (pearlRef.current) {
      const orbitAngle = t * 0.58 + activeIndex * 2.1;
      pearlRef.current.position.set(
        Math.cos(orbitAngle) * 1.48,
        Math.sin(orbitAngle * 1.3) * 0.56,
        Math.sin(orbitAngle) * 1.48
      );
    }

    if (goldBeadRef.current) {
      const orbitAngle = -t * 0.46 + activeIndex * 1.4 + 1.2;
      goldBeadRef.current.position.set(
        Math.cos(orbitAngle) * 1.66,
        Math.cos(orbitAngle * 1.1) * 0.48,
        Math.sin(orbitAngle) * 1.66
      );
    }

    if (motesRef.current) {
      motesRef.current.rotation.y = t * 0.08;
    }
  });

  return (
    <>
      <ambientLight intensity={1.18} color="#FFF8F1" />
      <directionalLight position={[4, 5, 6]} intensity={1.45} color="#FFF4E6" />
      <directionalLight position={[-4, -3, 3]} intensity={0.78} color="#EED0C8" />
      <pointLight position={[2.2, 1.5, 3]} intensity={0.95} color="#C88A2E" distance={10} />

      <group ref={outerGroupRef}>
        {/* Outer translucent frosted-ceramic botanical ribbon shell */}
        <mesh>
          <torusKnotGeometry args={[0.92, 0.22, 112, 24, 2, 3]} />
          <meshPhysicalMaterial
            ref={shellMatRef}
            color="#FAF2EC"
            transmission={0.72}
            thickness={1.55}
            ior={1.42}
            dispersion={0.12}
            roughness={0.2}
            clearcoat={0.5}
            sheen={0.9}
            sheenColor="#FAF6F1"
            attenuationColor="#E8CFC7"
            attenuationDistance={2.1}
          />
        </mesh>

        {/* Inner porcelain heart shifting warm blush-burgundy across Chapters 01–03 */}
        <mesh ref={innerCoreRef}>
          <icosahedronGeometry args={[0.46, 3]} />
          <meshPhysicalMaterial
            ref={coreMatRef}
            color="#F3DFD9"
            roughness={0.28}
            metalness={0.05}
            clearcoat={0.62}
            sheen={0.85}
            sheenColor="#FAF6F1"
          />
        </mesh>

        {/* Dual brushed amber-gold & deep burgundy harmonic orbital rings */}
        <mesh ref={ringARef}>
          <torusGeometry args={[1.48, 0.016, 16, 96]} />
          <meshStandardMaterial color="#C88A2E" roughness={0.3} metalness={0.64} />
        </mesh>

        <mesh ref={ringBRef}>
          <torusGeometry args={[1.68, 0.012, 16, 96]} />
          <meshStandardMaterial
            color="#6D1D34"
            roughness={0.36}
            metalness={0.3}
            transparent
            opacity={0.5}
          />
        </mesh>

        {/* Deep burgundy porcelain satellite bead */}
        <mesh ref={pearlRef}>
          <sphereGeometry args={[0.09, 24, 24]} />
          <meshPhysicalMaterial
            color="#6D1D34"
            roughness={0.22}
            clearcoat={0.75}
            metalness={0.1}
          />
        </mesh>

        {/* Muted amber-gold satellite bead */}
        <mesh ref={goldBeadRef}>
          <sphereGeometry args={[0.058, 20, 20]} />
          <meshStandardMaterial color="#C88A2E" roughness={0.28} metalness={0.68} />
        </mesh>

        {/* Subtle floating warm champagne shimmer motes */}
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
            size={0.045}
            sizeAttenuation
            transparent
            opacity={0.48}
            depthWrite={false}
          />
        </points>
      </group>
    </>
  );
};

class SculptureErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

function canUseWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const cores = navigator.hardwareConcurrency;
    if (typeof cores === 'number' && cores <= 2) return false;
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

export const PhilosophySculptureCanvas: React.FC<PhilosophySculptureCanvasProps> = ({
  activeIndex,
  reducedMotion,
  fallback,
}) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [inView, setInView] = useState(false);
  const [supported] = useState(() => canUseWebGL());
  const [lost, setLost] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => setInView(Boolean(entries[0]?.isIntersecting)),
      { rootMargin: '160px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!supported || lost || reducedMotion) {
    return <>{fallback}</>;
  }

  return (
    <div
      ref={wrapRef}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerRef.current.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      }}
      onMouseLeave={() => {
        pointerRef.current.x = 0;
        pointerRef.current.y = 0;
      }}
      className="relative h-full w-full"
    >
      <SculptureErrorBoundary fallback={fallback}>
        <Canvas
          dpr={[1, 1.25]}
          camera={{ position: [0, 0, 5.2], fov: 38, near: 0.1, far: 30 }}
          frameloop={inView ? 'always' : 'demand'}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener('webglcontextlost', (e) => {
              e.preventDefault();
              setLost(true);
            });
          }}
        >
          <ChapterSculptureRig
            activeIndex={activeIndex}
            reducedMotion={reducedMotion}
            pointerRef={pointerRef}
          />
        </Canvas>
      </SculptureErrorBoundary>
    </div>
  );
};
