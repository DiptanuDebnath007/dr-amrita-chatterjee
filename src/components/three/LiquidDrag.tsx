import React, { Component, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { ChevronLeft, ChevronRight, Hand, Loader2, Play, X } from 'lucide-react';
import { ContentSeriesItem } from '../../data/siteData';

interface LiquidDragProps {
  items: ContentSeriesItem[];
  activeIndex: number;
  onActiveChange: (index: number) => void;
  onSelectActive: (item: ContentSeriesItem) => void;
  maxDpr?: number;
  reducedMotion?: boolean;
}

const liquidCardVertex = /* glsl */ `
  uniform float uVelocity;
  uniform float uTime;
  uniform float uActive;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;

    // Subtle fluid horizontal curve proportional to drag/slide velocity
    float clampedVel = clamp(uVelocity, -2.5, 2.5);
    float bend = sin(uv.y * 3.14159265) * clampedVel * 0.16;
    float edgeWave = sin(uv.y * 6.5 + uTime * 2.0) * abs(clampedVel) * 0.025;
    pos.x -= bend;
    pos.z += edgeWave + sin(uv.x * 3.14159265) * abs(clampedVel) * 0.09;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const liquidCardFragment = /* glsl */ `
  uniform sampler2D uTexture;
  uniform float uVelocity;
  uniform float uActive;
  uniform float uOpacity;
  varying vec2 vUv;

  // Aspect-accurate 3:4 rounded rectangle SDF (crisp uniform corner radius)
  float roundedRectSDF(vec2 uv, vec2 aspect, float radius) {
    vec2 p = (uv - 0.5) * aspect;
    vec2 halfSize = aspect * 0.5 - vec2(radius);
    vec2 q = abs(p) - halfSize;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
  }

  void main() {
    vec2 aspect = vec2(0.75, 1.0);
    float dist = roundedRectSDF(vUv, aspect, 0.058);

    // Razor-sharp anti-aliased corner mask
    float alphaMask = 1.0 - smoothstep(-0.0022, 0.0022, dist);
    if (alphaMask < 0.01) discard;

    // Gentle velocity UV shift (restrained, zero ugly ghosting)
    float shift = clamp(uVelocity * 0.006, -0.012, 0.012);
    vec3 texColor;
    if (abs(shift) > 0.0008) {
      texColor.r = texture2D(uTexture, vec2(clamp(vUv.x + shift * 0.5, 0.0, 1.0), vUv.y)).r;
      texColor.g = texture2D(uTexture, vUv).g;
      texColor.b = texture2D(uTexture, vec2(clamp(vUv.x - shift * 0.5, 0.0, 1.0), vUv.y)).b;
    } else {
      texColor = texture2D(uTexture, vUv).rgb;
    }

    // Crisp 1.5px liquid-pearl specular rim around card edge
    float borderBand = smoothstep(-0.010, -0.003, dist) * alphaMask;
    vec3 pearlRim = mix(vec3(1.0, 0.992, 0.980), vec3(0.784, 0.541, 0.180), 0.24);
    vec3 color = mix(texColor, pearlRim, borderBand * (0.45 + uActive * 0.35));

    // Gentle airy veil on flanking inactive cards (active centered card = 100% original pixel color)
    vec3 warmIvory = vec3(0.980, 0.965, 0.945);
    color = mix(color, warmIvory, (1.0 - uActive) * 0.14);

    gl_FragColor = vec4(color, alphaMask * uOpacity);
  }
`;

function createEditorialPlaceholderTexture(item: ContentSeriesItem): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 900;
  canvas.height = 1200;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(450, 320, 50, 450, 600, 760);
    grad.addColorStop(0, '#9E3D57');
    grad.addColorStop(0.62, '#6D1D34');
    grad.addColorStop(1, '#4C1223');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 900, 1200);

    ctx.fillStyle = '#F4D9B7';
    ctx.font = '600 28px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(item.seriesLabel.toUpperCase(), 450, 150);

    ctx.fillStyle = '#FAF6F1';
    ctx.font = 'italic 500 66px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(item.episodeTag, 450, 240);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.NoColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  return tex;
}

/** Loads real local Instagram thumbnail cleanly into a crisp 900x1200 CanvasTexture */
function useSeriesCardTexture(item: ContentSeriesItem): THREE.Texture {
  const textureRef = useRef<THREE.Texture | null>(null);
  const [texture, setTexture] = useState<THREE.Texture>(() => {
    const initial = createEditorialPlaceholderTexture(item);
    textureRef.current = initial;
    return initial;
  });

  useEffect(() => {
    let cancelled = false;
    let triedFallback = false;

    const loadSrc = (src: string) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onerror = () => {
        if (cancelled) return;
        if (!triedFallback && item.fallbackThumbnailUrl && item.fallbackThumbnailUrl !== src) {
          triedFallback = true;
          loadSrc(item.fallbackThumbnailUrl);
        }
      };
      img.onload = () => {
        if (cancelled) return;
        const canvas = document.createElement('canvas');
        canvas.width = 900;
        canvas.height = 1200;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';

        if (item.thumbnailStyle === 'editorial-cutout') {
          const grad = ctx.createRadialGradient(450, 300, 50, 450, 600, 800);
          grad.addColorStop(0, '#A6425C');
          grad.addColorStop(0.62, '#6D1D34');
          grad.addColorStop(1, '#4C1223');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, 900, 1200);

          ctx.fillStyle = '#F4D9B7';
          ctx.font = '600 25px "Plus Jakarta Sans", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('@THE_GYNAE_GIGGLES  ×  @BLUTRIBE.BLUBOX', 450, 126);

          ctx.fillStyle = '#FAF6F1';
          ctx.font = '600 76px "Cormorant Garamond", Georgia, serif';
          ctx.fillText('COLLABORATIONS', 450, 218);

          const targetH = 850;
          const targetW = (img.width / img.height) * targetH;
          ctx.drawImage(img, (900 - targetW) / 2, 1200 - targetH, targetW, targetH);
        } else {
          const scale = Math.max(900 / img.width, 1200 / img.height);
          const drawW = img.width * scale;
          const drawH = img.height * scale;
          const dx = (900 - drawW) / 2;
          let yRatio = 0.38;
          if (item.thumbnailPosition?.includes('26%')) yRatio = 0.24;
          else if (item.thumbnailPosition?.includes('42%')) yRatio = 0.42;
          else if (item.thumbnailPosition?.includes('88%')) yRatio = 0.92;
          const dy = (1200 - drawH) * yRatio;
          ctx.drawImage(img, dx, dy, drawW, drawH);
        }

        const nextTex = new THREE.CanvasTexture(canvas);
        nextTex.colorSpace = THREE.NoColorSpace;
        nextTex.minFilter = THREE.LinearFilter;
        nextTex.magFilter = THREE.LinearFilter;
        nextTex.generateMipmaps = false;
        nextTex.needsUpdate = true;

        const oldTex = textureRef.current;
        textureRef.current = nextTex;
        setTexture(nextTex);

        if (oldTex && oldTex !== nextTex) {
          window.requestAnimationFrame(() => oldTex.dispose());
        }
      };
      img.src = src;
    };

    loadSrc(item.thumbnailUrl);

    return () => {
      cancelled = true;
    };
  }, [item]);

  useEffect(() => {
    return () => {
      const current = textureRef.current;
      textureRef.current = null;
      if (current) current.dispose();
    };
  }, []);

  return texture;
}

interface LiquidCardMeshProps {
  item: ContentSeriesItem;
  index: number;
  scrollPosRef: React.MutableRefObject<number>;
  velocityRef: React.MutableRefObject<number>;
  onCardClick: (index: number) => void;
}

const LiquidCardMesh: React.FC<LiquidCardMeshProps> = ({
  item,
  index,
  scrollPosRef,
  velocityRef,
  onCardClick,
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const texture = useSeriesCardTexture(item);

  const uniforms = useMemo(
    () => ({
      uTexture: { value: texture },
      uVelocity: { value: 0 },
      uTime: { value: 0 },
      uActive: { value: 0 },
      uOpacity: { value: 1 },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useEffect(() => {
    if (matRef.current) {
      matRef.current.uniforms.uTexture.value = texture;
    }
  }, [texture]);

  useFrame((state) => {
    const dist = index - scrollPosRef.current;
    const absDist = Math.abs(dist);
    const activeWeight = Math.max(0, 1 - absDist);

    if (meshRef.current) {
      meshRef.current.position.x = dist * 2.52;
      meshRef.current.position.z = activeWeight * 0.62 - absDist * 0.22;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.85 + index) * 0.025;
      meshRef.current.rotation.y = THREE.MathUtils.clamp(-dist * 0.14, -0.28, 0.28);
      const scale = 0.86 + activeWeight * 0.16;
      meshRef.current.scale.setScalar(scale);
    }

    if (matRef.current) {
      matRef.current.uniforms.uVelocity.value = velocityRef.current;
      matRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      matRef.current.uniforms.uActive.value = activeWeight;
      matRef.current.uniforms.uOpacity.value = Math.max(0.35, 1 - absDist * 0.32);
    }
  });

  return (
    <mesh
      ref={meshRef}
      onClick={(e) => {
        e.stopPropagation();
        onCardClick(index);
      }}
    >
      <planeGeometry args={[2.16, 2.88, 28, 28]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={liquidCardVertex}
        fragmentShader={liquidCardFragment}
        uniforms={uniforms}
        toneMapped={false}
        transparent
      />
    </mesh>
  );
};

interface LiquidSceneProps {
  items: ContentSeriesItem[];
  targetIndexRef: React.MutableRefObject<number>;
  scrollPosRef: React.MutableRefObject<number>;
  velocityRef: React.MutableRefObject<number>;
  draggingRef: React.MutableRefObject<boolean>;
  onSnapIndex: (index: number) => void;
  onCardClick: (index: number) => void;
}

const LiquidDragScene: React.FC<LiquidSceneProps> = ({
  items,
  targetIndexRef,
  scrollPosRef,
  velocityRef,
  draggingRef,
  onSnapIndex,
  onCardClick,
}) => {
  const lastReportedRef = useRef(-1);

  useEffect(() => {
    lastReportedRef.current = targetIndexRef.current;
  }, [items.length, targetIndexRef]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const prev = scrollPosRef.current;

    if (!draggingRef.current) {
      const lerpAlpha = 1 - Math.exp(-dt * 9.5);
      scrollPosRef.current = THREE.MathUtils.lerp(
        scrollPosRef.current,
        targetIndexRef.current,
        lerpAlpha
      );
      if (Math.abs(scrollPosRef.current - targetIndexRef.current) < 0.0005) {
        scrollPosRef.current = targetIndexRef.current;
      }
    }

    const rawVel = dt > 0 ? ((scrollPosRef.current - prev) / dt) * 0.25 : 0;
    velocityRef.current = THREE.MathUtils.lerp(velocityRef.current, rawVel, 0.2);

    // Only report live nearest index during active touch/mouse drag so button/dot jumps never get interrupted mid-flight
    if (draggingRef.current) {
      const maxIdx = Math.max(0, items.length - 1);
      const nearest = Math.max(0, Math.min(maxIdx, Math.round(scrollPosRef.current)));
      if (nearest !== lastReportedRef.current) {
        lastReportedRef.current = nearest;
        onSnapIndex(nearest);
      }
    } else {
      lastReportedRef.current = targetIndexRef.current;
    }
  });

  return (
    <>
      {items.map((item, idx) => (
        <LiquidCardMesh
          key={item.id}
          item={item}
          index={idx}
          scrollPosRef={scrollPosRef}
          velocityRef={velocityRef}
          onCardClick={onCardClick}
        />
      ))}
    </>
  );
};

class LiquidDragErrorBoundary extends Component<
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

function supportsWebGL2(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const cores = navigator.hardwareConcurrency;
    if (typeof cores === 'number' && cores <= 2) return false;
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2'));
  } catch {
    return false;
  }
}

export const LiquidDrag: React.FC<LiquidDragProps> = ({
  items,
  activeIndex,
  onActiveChange,
  onSelectActive,
  maxDpr = 1.25,
  reducedMotion = false,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const targetIndexRef = useRef(activeIndex);
  const scrollPosRef = useRef(activeIndex);
  const velocityRef = useRef(0);
  const draggingRef = useRef(false);

  // Mouse drag tracking
  const mouseStartXRef = useRef(0);
  const mouseStartPosRef = useRef(0);
  const movedDistanceRef = useRef(0);

  // Mobile touch axis-locked swipe tracking
  const touchStartXRef = useRef(0);
  const touchStartYRef = useRef(0);
  const touchStartPosRef = useRef(0);
  const touchStartTimeRef = useRef(0);
  const touchAxisRef = useRef<'none' | 'x' | 'y'>('none');

  const [inView, setInView] = useState(false);
  const [webglReady] = useState(() => supportsWebGL2());
  const [lost, setLost] = useState(false);
  const [inlinePreviewOpen, setInlinePreviewOpen] = useState(false);
  const [inlineFrameLoaded, setInlineFrameLoaded] = useState(false);

  const clampedActive = Math.max(0, Math.min(Math.max(0, items.length - 1), activeIndex));
  const activeItem = items[clampedActive] ?? items[0];
  const hasMultiple = items.length > 1;

  // Reset inline preview loading spinner when switching slides while inline preview is open
  useEffect(() => {
    if (!inlinePreviewOpen) return;
    setInlineFrameLoaded(false);
    if (!activeItem?.reelShortcode) {
      setInlinePreviewOpen(false);
    }
  }, [clampedActive, activeItem?.reelShortcode, inlinePreviewOpen]);

  // Reset scroll coordinates cleanly whenever filtered items list changes
  const itemsSignature = items.map((i) => i.id).join('|');
  useEffect(() => {
    const safeIdx = Math.max(0, Math.min(Math.max(0, items.length - 1), activeIndex));
    targetIndexRef.current = safeIdx;
    scrollPosRef.current = safeIdx;
    velocityRef.current = 0;
    draggingRef.current = false;
    setInlinePreviewOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itemsSignature]);

  useEffect(() => {
    targetIndexRef.current = clampedActive;
  }, [clampedActive]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => setInView(Boolean(entries[0]?.isIntersecting)),
      { rootMargin: '200px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const goToIndex = useCallback(
    (nextIdx: number) => {
      if (items.length === 0) return;
      const wrapped = ((nextIdx % items.length) + items.length) % items.length;
      targetIndexRef.current = wrapped;
      onActiveChange(wrapped);
    },
    [items.length, onActiveChange]
  );

  const goPrev = useCallback(() => {
    if (!hasMultiple) return;
    goToIndex(clampedActive - 1);
  }, [hasMultiple, clampedActive, goToIndex]);

  const goNext = useCallback(() => {
    if (!hasMultiple) return;
    goToIndex(clampedActive + 1);
  }, [hasMultiple, clampedActive, goToIndex]);

  const handleCardClick = useCallback(
    (idx: number) => {
      if (movedDistanceRef.current > 12) return;
      if (idx === clampedActive && items[idx]) {
        if (items[idx].reelShortcode) {
          setInlineFrameLoaded(false);
          setInlinePreviewOpen(true);
        } else {
          onSelectActive(items[idx]);
        }
      } else {
        goToIndex(idx);
      }
    },
    [clampedActive, items, onSelectActive, goToIndex]
  );

  // Keyboard accessibility (Left / Right arrows)
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    }
  };

  // Dedicated mobile touch swipe engine (axis-locked so vertical page scroll never glitches)
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!hasMultiple || e.touches.length !== 1) return;
    const touch = e.touches[0];
    touchStartXRef.current = touch.clientX;
    touchStartYRef.current = touch.clientY;
    touchStartPosRef.current = scrollPosRef.current;
    touchStartTimeRef.current = performance.now();
    touchAxisRef.current = 'none';
    movedDistanceRef.current = 0;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!hasMultiple || e.touches.length !== 1) return;
    const touch = e.touches[0];
    const dx = touch.clientX - touchStartXRef.current;
    const dy = touch.clientY - touchStartYRef.current;

    if (touchAxisRef.current === 'none') {
      if (Math.abs(dx) < 7 && Math.abs(dy) < 7) return;
      touchAxisRef.current = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
    }

    if (touchAxisRef.current !== 'x') return;

    draggingRef.current = true;
    movedDistanceRef.current = Math.max(movedDistanceRef.current, Math.abs(dx));
    const nextPos = touchStartPosRef.current - dx / 210;
    scrollPosRef.current = Math.max(-0.28, Math.min(items.length - 0.72, nextPos));
  };

  const finishTouch = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchAxisRef.current !== 'x') {
      touchAxisRef.current = 'none';
      draggingRef.current = false;
      return;
    }

    const endTouch = e.changedTouches[0];
    const dx = endTouch ? endTouch.clientX - touchStartXRef.current : 0;
    const elapsed = Math.max(16, performance.now() - touchStartTimeRef.current);
    const swipeVelocity = dx / elapsed; // px per ms

    draggingRef.current = false;
    touchAxisRef.current = 'none';

    let nextIdx = Math.round(scrollPosRef.current);
    // Quick flick gesture snaps immediately to next/previous card
    if (swipeVelocity < -0.32 || dx < -55) {
      nextIdx = Math.min(items.length - 1, Math.round(touchStartPosRef.current) + 1);
    } else if (swipeVelocity > 0.32 || dx > 55) {
      nextIdx = Math.max(0, Math.round(touchStartPosRef.current) - 1);
    }

    nextIdx = Math.max(0, Math.min(items.length - 1, nextIdx));
    targetIndexRef.current = nextIdx;
    onActiveChange(nextIdx);
  };

  // Dedicated desktop mouse drag (cleanly separated from side buttons & touch)
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!hasMultiple || e.button !== 0) return;
    draggingRef.current = true;
    mouseStartXRef.current = e.clientX;
    mouseStartPosRef.current = scrollPosRef.current;
    movedDistanceRef.current = 0;

    const handleWindowMove = (ev: MouseEvent) => {
      if (!draggingRef.current) return;
      const dx = ev.clientX - mouseStartXRef.current;
      movedDistanceRef.current = Math.max(movedDistanceRef.current, Math.abs(dx));
      const nextPos = mouseStartPosRef.current - dx / 250;
      scrollPosRef.current = Math.max(-0.28, Math.min(items.length - 0.72, nextPos));
    };

    const handleWindowUp = () => {
      window.removeEventListener('mousemove', handleWindowMove);
      window.removeEventListener('mouseup', handleWindowUp);
      if (!draggingRef.current) return;
      draggingRef.current = false;
      const snapped = Math.max(
        0,
        Math.min(items.length - 1, Math.round(scrollPosRef.current))
      );
      targetIndexRef.current = snapped;
      onActiveChange(snapped);
    };

    window.addEventListener('mousemove', handleWindowMove);
    window.addEventListener('mouseup', handleWindowUp);
  };

  const fallbackSlider = (
    <div
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={finishTouch}
      onTouchCancel={finishTouch}
      className="relative flex h-[390px] w-full items-center justify-center overflow-hidden px-4 sm:h-[450px]"
    >
      {items.map((item, idx) => {
        const offset = idx - clampedActive;
        const isCurrent = offset === 0;
        if (Math.abs(offset) > 2) return null;

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => handleCardClick(idx)}
            style={{
              transform: `translate3d(${offset * 82}%, 0, 0) scale(${isCurrent ? 1 : 0.84})`,
              opacity: isCurrent ? 1 : 0.62,
              zIndex: isCurrent ? 20 : 10 - Math.abs(offset),
              transition: reducedMotion
                ? 'none'
                : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1), opacity 350ms ease',
            }}
            className="absolute aspect-[3/4] w-[235px] overflow-hidden rounded-[24px] border border-white/80 bg-[#FAF6F1] shadow-editorial sm:w-[275px]"
          >
            {item.thumbnailStyle === 'editorial-cutout' ? (
              <div
                className="flex h-full w-full flex-col justify-between"
                style={{
                  background:
                    'radial-gradient(ellipse at 50% 25%, #A6425C 0%, #6D1D34 62%, #4C1223 100%)',
                }}
              >
                <p className="pt-8 text-center font-serif text-2xl font-semibold text-[#FAF6F1]">
                  COLLABORATIONS
                </p>
                <img
                  src={item.thumbnailUrl}
                  alt={item.title}
                  className="h-[72%] w-full object-contain object-bottom"
                />
              </div>
            ) : (
              <img
                src={item.thumbnailUrl}
                alt={item.title}
                className={`h-full w-full object-cover ${item.thumbnailPosition ?? 'object-top'}`}
              />
            )}
          </button>
        );
      })}
    </div>
  );

  const showWebGL = webglReady && !lost && !reducedMotion;

  return (
    <div
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-roledescription="carousel"
      aria-label="Signature Series Instagram Reels"
      className="relative outline-none focus-visible:ring-2 focus-visible:ring-[#6D1D34] focus-visible:ring-offset-4 rounded-[26px]"
    >
      {/* Flanking Layout: BIG Visible Desktop Side Buttons OUTSIDE the Sliding Card Stage */}
      <div className="flex items-center gap-3 md:gap-5">
        {/* BIG Desktop Left Button (hidden on mobile phones; touch swipe handles phones) */}
        <button
          type="button"
          onClick={goPrev}
          disabled={!hasMultiple}
          aria-label="Previous video card"
          className={`hidden h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-white/85 bg-[#6D1D34] text-[#FAF6F1] shadow-[0_14px_34px_-10px_rgba(109,29,52,0.55)] transition-all duration-200 md:inline-flex lg:h-16 lg:w-16 ${
            hasMultiple
              ? 'cursor-pointer hover:scale-105 hover:bg-[#541427] active:scale-95'
              : 'cursor-not-allowed opacity-30'
          }`}
        >
          <ChevronLeft className="h-7 w-7 stroke-[2.2]" />
        </button>

        {/* Center Sliding Card Viewport (Touch Swipe on Phone + Mouse Drag on Desktop) */}
        <div
          ref={stageRef}
          onMouseDown={handleMouseDown}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={finishTouch}
          onTouchCancel={finishTouch}
          className={`relative flex-1 min-w-0 overflow-hidden rounded-[26px] border border-white/75 bg-[#FAF6F1]/55 select-none ${
            hasMultiple ? 'cursor-grab active:cursor-grabbing' : ''
          }`}
          style={{ touchAction: 'pan-y' }}
        >
          {showWebGL ? (
            <div className="relative h-[400px] w-full sm:h-[465px]">
              <LiquidDragErrorBoundary fallback={fallbackSlider}>
                <Canvas
                  flat
                  dpr={[1, maxDpr]}
                  camera={{ position: [0, 0, 5.45], fov: 40, near: 0.1, far: 30 }}
                  frameloop={inView ? 'always' : 'demand'}
                  gl={{
                    antialias: true,
                    alpha: true,
                    toneMapping: THREE.NoToneMapping,
                    powerPreference: 'high-performance',
                  }}
                  onCreated={({ gl }) => {
                    gl.domElement.addEventListener('webglcontextlost', (e) => {
                      e.preventDefault();
                      setLost(true);
                    });
                  }}
                >
                  <LiquidDragScene
                    items={items}
                    targetIndexRef={targetIndexRef}
                    scrollPosRef={scrollPosRef}
                    velocityRef={velocityRef}
                    draggingRef={draggingRef}
                    onSnapIndex={onActiveChange}
                    onCardClick={handleCardClick}
                  />
                </Canvas>
              </LiquidDragErrorBoundary>
            </div>
          ) : (
            fallbackSlider
          )}

          {/* Soft left/right warm ivory edge fades so side cards exit smoothly instead of hard-clipping */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#FAF6F1]/85 to-transparent sm:w-16"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#FAF6F1]/85 to-transparent sm:w-16"
          />

          {/* Inline Live Instagram Video Preview Overlay (plays right inside the carousel!) */}
          {inlinePreviewOpen && activeItem?.reelShortcode && (
            <div
              onMouseDown={(e) => e.stopPropagation()}
              onTouchStart={(e) => e.stopPropagation()}
              className="absolute inset-0 z-30 flex items-center justify-center bg-[#FAF6F1]/82 p-3 backdrop-blur-md sm:p-4"
            >
              <button
                type="button"
                onClick={() => setInlinePreviewOpen(false)}
                className="absolute right-3 top-3 z-40 inline-flex items-center gap-1.5 rounded-full border border-[#DFD2C5] bg-[#FAF6F1]/95 px-3.5 py-2 text-xs font-semibold text-[#1F1816] shadow-soft transition-colors hover:border-[#6D1D34] hover:text-[#6D1D34]"
              >
                <X className="h-3.5 w-3.5 stroke-[2]" />
                <span>Back to Cards</span>
              </button>

              <div className="relative h-full w-full max-w-[330px] overflow-hidden rounded-[22px] border border-white/85 bg-white shadow-editorial">
                {!inlineFrameLoaded && (
                  <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2.5 bg-[#FAF6F1] px-5 text-center">
                    <Loader2 className="h-6 w-6 animate-spin text-[#6D1D34] stroke-[1.8]" />
                    <p className="font-serif text-base text-[#1F1816]">
                      Opening Live Instagram Preview…
                    </p>
                  </div>
                )}
                <iframe
                  key={activeItem.reelShortcode}
                  title={`${activeItem.title} — Live Instagram Reel Preview`}
                  src={`https://www.instagram.com/reel/${activeItem.reelShortcode}/embed/?cr=1&v=14&wp=540`}
                  className="h-full w-full border-0"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  allowFullScreen
                  onLoad={() => setInlineFrameLoaded(true)}
                />
              </div>
            </div>
          )}

          {/* Clear Floating Live Preview Pill anchored to Bottom-Center of the Active Card */}
          {activeItem && !inlinePreviewOpen && (
            <div className="pointer-events-none absolute inset-x-0 bottom-4 z-20 flex justify-center">
              <button
                type="button"
                onMouseDown={(e) => e.stopPropagation()}
                onTouchStart={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  if (activeItem.reelShortcode) {
                    setInlineFrameLoaded(false);
                    setInlinePreviewOpen(true);
                  } else {
                    onSelectActive(activeItem);
                  }
                }}
                className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/60 bg-[#6D1D34]/95 px-5 py-2.5 text-xs font-semibold text-[#FAF6F1] shadow-editorial backdrop-blur-md transition-transform hover:scale-105 hover:bg-[#541427]"
              >
                <Play className="h-3.5 w-3.5 fill-current stroke-[1.8]" />
                <span>
                  {activeItem.reelShortcode ? 'Play Live Preview' : 'View Episode Note'}
                </span>
              </button>
            </div>
          )}
        </div>

        {/* BIG Desktop Right Button (hidden on mobile phones; touch swipe handles phones) */}
        <button
          type="button"
          onClick={goNext}
          disabled={!hasMultiple}
          aria-label="Next video card"
          className={`hidden h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-white/85 bg-[#6D1D34] text-[#FAF6F1] shadow-[0_14px_34px_-10px_rgba(109,29,52,0.55)] transition-all duration-200 md:inline-flex lg:h-16 lg:w-16 ${
            hasMultiple
              ? 'cursor-pointer hover:scale-105 hover:bg-[#541427] active:scale-95'
              : 'cursor-not-allowed opacity-30'
          }`}
        >
          <ChevronRight className="h-7 w-7 stroke-[2.2]" />
        </button>
      </div>

      {/* Pagination Dots & Mobile Touch-Swipe Indicator Row */}
      {hasMultiple && (
        <div className="mt-5 flex flex-col items-center justify-between gap-3 sm:flex-row sm:px-2">
          {/* Mobile Touch Swipe Guidance */}
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C514E] md:hidden">
            <Hand className="h-3.5 w-3.5 text-[#875A18] stroke-[1.8]" />
            <span>Swipe left or right to browse · Tap to watch</span>
          </span>

          {/* Desktop Hint */}
          <span className="hidden text-xs font-medium text-[#5C514E] md:inline-block">
            Use the side arrows, drag cards, or press ← / → keys
          </span>

          {/* Clickable Pagination Dots */}
          <div className="flex items-center gap-2" role="tablist" aria-label="Slide pagination">
            {items.map((item, idx) => {
              const isCurrent = idx === clampedActive;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Go to slide ${idx + 1}: ${item.title}`}
                  onClick={() => goToIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    isCurrent
                      ? 'w-8 bg-[#6D1D34]'
                      : 'w-2.5 bg-[#D4C4B7] hover:bg-[#C88A2E]'
                  }`}
                />
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
