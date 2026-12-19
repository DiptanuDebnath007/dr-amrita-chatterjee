import React, { useEffect, useRef } from 'react';
import { SITE_DATA } from '../../data/siteData';

interface ScrollVelocityRibbonProps {
  reducedMotion: boolean;
}

const RIBBON_ITEMS = [
  SITE_DATA.profile.brandName,
  SITE_DATA.profile.tagline,
  SITE_DATA.profile.qualificationsString,
  'Destigmatizing Women’s Health',
  'Science Made Human',
  'Preventive & Informed Care',
];

/**
 * Kinetic scroll-velocity editorial ribbon inspired by React Bits ScrollVelocity.
 * Strictly GPU-composited via translate3d; gracefully static under prefers-reduced-motion.
 */
export const ScrollVelocityRibbon: React.FC<ScrollVelocityRibbonProps> = ({
  reducedMotion,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const velocityRef = useRef(0);
  const lastScrollRef = useRef(0);
  const visibleRef = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || reducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        visibleRef.current = Boolean(entries[0]?.isIntersecting);
      },
      { rootMargin: '120px 0px' }
    );
    observer.observe(track);

    lastScrollRef.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastScrollRef.current;
      lastScrollRef.current = y;
      velocityRef.current = Math.max(-18, Math.min(18, velocityRef.current + delta * 0.14));
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();

    const loop = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (visibleRef.current && track) {
        const halfWidth = track.scrollWidth / 2 || 1;
        // Gentle constant editorial drift + subtle scroll velocity surge
        const speed = 34 + velocityRef.current * 10;
        offsetRef.current = (offsetRef.current - speed * dt) % halfWidth;
        if (offsetRef.current > 0) offsetRef.current -= halfWidth;

        velocityRef.current *= 0.92;
        track.style.transform = `translate3d(${offsetRef.current.toFixed(2)}px, 0, 0)`;
      }

      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, [reducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="relative z-10 overflow-hidden border-y border-white/60 bg-[#FAF6F1]/55 py-4 backdrop-blur-md select-none"
    >
      <div
        ref={trackRef}
        className={`flex w-max items-center gap-8 whitespace-nowrap will-change-transform ${
          reducedMotion ? 'mx-auto flex-wrap justify-center px-6' : ''
        }`}
      >
        {(reducedMotion ? RIBBON_ITEMS : [...RIBBON_ITEMS, ...RIBBON_ITEMS]).map(
          (item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-8 font-serif text-lg tracking-wide text-[#5C514E] sm:text-xl"
            >
              <span className={idx % 2 === 1 ? 'italic text-[#6D1D34]' : 'text-[#1F1816]'}>
                {item}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#C88A2E]" />
            </span>
          )
        )}
      </div>
    </div>
  );
};
