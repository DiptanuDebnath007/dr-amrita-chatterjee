import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { SITE_DATA } from '../../data/siteData';
import { EditorialGlassCard } from '../ui/EditorialGlassCard';

const PhilosophySculptureCanvas = lazy(() =>
  import('../three/PhilosophySculptureCanvas').then((mod) => ({
    default: mod.PhilosophySculptureCanvas,
  }))
);

gsap.registerPlugin(ScrollTrigger);

interface PhilosophyStorySectionProps {
  reducedMotion: boolean;
}

/**
 * Architectural organic emblem inside a liquid-glass rimmed frosted ceramic arch.
 * Pure GPU-composited SVG transforms (zero extra WebGL context overhead).
 */
const PillarSculpturalGraphic: React.FC<{
  activeIndex: number;
  reducedMotion: boolean;
}> = ({ activeIndex, reducedMotion }) => {
  const rotation = activeIndex * 38;
  const ringScale = 1 + activeIndex * 0.04;

  return (
    <EditorialGlassCard
      variant="card"
      disabledMotion={reducedMotion}
      aria-hidden="true"
      className="relative mx-auto flex aspect-[4/5] w-full max-w-[405px] items-center justify-center overflow-hidden rounded-t-[205px] rounded-b-[26px] p-8"
    >
      <svg viewBox="0 0 320 400" fill="none" className="h-full w-full">
        <path
          d="M40 360 V160 C40 93.7 93.7 40 160 40 C226.3 40 280 93.7 280 160 V360"
          stroke="#DFD2C5"
          strokeWidth="1"
        />
        <path
          d="M68 360 V168 C68 117.2 109.2 76 160 76 C210.8 76 252 117.2 252 168 V360"
          stroke="#C88A2E"
          strokeWidth="0.95"
          strokeOpacity="0.52"
        />

        <g
          style={{
            transform: `rotate(${rotation}deg) scale(${ringScale})`,
            transformOrigin: '160px 200px',
            transition: reducedMotion
              ? 'none'
              : 'transform 800ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <ellipse
            cx="160"
            cy="200"
            rx="84"
            ry="118"
            stroke="#6D1D34"
            strokeOpacity="0.24"
            strokeWidth="1.2"
          />
          <ellipse
            cx="160"
            cy="200"
            rx="112"
            ry="62"
            transform="rotate(-24 160 200)"
            stroke="#C88A2E"
            strokeOpacity="0.48"
            strokeWidth="1"
          />
          <circle cx="160" cy="82" r="5" fill="#6D1D34" />
          <circle cx="236" cy="244" r="3.5" fill="#C88A2E" />
        </g>

        <circle cx="160" cy="200" r="56" fill="#FAF6F1" fillOpacity="0.86" stroke="#E5D9CD" strokeWidth="1" />
        <circle
          cx="160"
          cy="200"
          r="46"
          fill="#6D1D34"
          fillOpacity={activeIndex === 0 ? '0.07' : activeIndex === 1 ? '0.11' : '0.15'}
          style={{ transition: 'fill-opacity 500ms ease' }}
        />
      </svg>

      {/* Center Chapter Numeral */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        <span className="font-serif text-4xl italic text-[#6D1D34]">
          {SITE_DATA.philosophyPillars[activeIndex]?.index}
        </span>
        <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#5C514E]">
          of 03
        </span>
      </div>

      {/* Bottom Reflection Caption Plate */}
      <div className="absolute inset-x-5 bottom-5">
        <EditorialGlassCard
          variant="card"
          interactive={false}
          className="rounded-2xl px-5 py-3.5 text-center"
        >
          <p className="font-serif text-base italic text-[#1F1816]">
            “{SITE_DATA.philosophyPillars[activeIndex]?.reflectionNote}”
          </p>
        </EditorialGlassCard>
      </div>
    </EditorialGlassCard>
  );
};

export const PhilosophyStorySection: React.FC<PhilosophyStorySectionProps> = ({
  reducedMotion,
}) => {
  const pinSectionRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const el = pinSectionRef.current;
    if (!el || reducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const st = ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: '+=200%',
        pin: true,
        scrub: 0.4,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress;
          setScrollProgress(p);
          const nextIdx = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
          setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
        },
      });
      scrollTriggerRef.current = st;

      return () => {
        st.kill();
        scrollTriggerRef.current = null;
      };
    });

    return () => mm.revert();
  }, [reducedMotion]);

  const jumpToChapter = (idx: number) => {
    setActiveIndex(idx);
    const st = scrollTriggerRef.current;
    if (st && !reducedMotion) {
      const targetProgress = idx === 0 ? 0.08 : idx === 1 ? 0.5 : 0.92;
      const targetY = st.start + (st.end - st.start) * targetProgress;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  const activePillar = SITE_DATA.philosophyPillars[activeIndex];

  return (
    <section
      id="philosophy"
      aria-labelledby="philosophy-heading"
      className="relative z-10"
    >
      {/* Desktop Pinned Editorial Storytelling Chapter */}
      <div
        ref={pinSectionRef}
        className="hidden min-h-screen items-center py-20 lg:flex"
      >
        <div className="mx-auto w-full max-w-7xl px-10">
          <div className="mb-9 flex items-end justify-between border-b border-[#E6DACD]/80 pb-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#875A18]">
                Editorial Philosophy · Helping Women Understand
              </p>
              <h2
                id="philosophy-heading"
                className="mt-2 font-serif text-4xl font-medium tracking-editorial text-[#1F1816] xl:text-5xl"
              >
                Three pillars of <span className="italic text-[#6D1D34]">humanized</span> care
              </h2>
            </div>

            {/* Interactive Chapter Progress Pills */}
            <div className="flex items-center gap-3">
              {SITE_DATA.philosophyPillars.map((pillar, idx) => {
                const isActive = idx === activeIndex;
                return isActive ? (
                  <button
                    key={pillar.index}
                    type="button"
                    onClick={() => jumpToChapter(idx)}
                    aria-current="step"
                    className="flex items-center gap-2 rounded-full bg-[#6D1D34] px-4 py-2 text-xs font-semibold text-[#FAF6F1] shadow-soft"
                  >
                    <span>{pillar.index}</span>
                    <span className="hidden xl:inline">{pillar.italicAccent}</span>
                  </button>
                ) : (
                  <EditorialGlassCard
                    key={pillar.index}
                    variant="pill"
                    disabledMotion={reducedMotion}
                  >
                    <button
                      type="button"
                      onClick={() => jumpToChapter(idx)}
                      className="flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-[#5C514E] transition-colors hover:text-[#6D1D34]"
                    >
                      <span>{pillar.index}</span>
                      <span className="hidden xl:inline">{pillar.italicAccent}</span>
                    </button>
                  </EditorialGlassCard>
                );
              })}
            </div>
          </div>

          {/* Continuous Chapter Scrubber Hairline */}
          <div className="mb-10 h-[2px] w-full overflow-hidden rounded-full bg-[#E8DDD1]">
            <div
              className="h-full origin-left bg-[#6D1D34]"
              style={{
                transform: `scaleX(${Math.max(0.08, scrollProgress || (activeIndex + 1) / 3)})`,
                transition: reducedMotion ? 'none' : 'transform 220ms ease-out',
              }}
            />
          </div>

          <div className="grid grid-cols-12 items-center gap-10">
            {/* Left Storytelling Frosted Glass Narrative Panel */}
            <div className="col-span-7">
              <EditorialGlassCard
                variant="card"
                disabledMotion={reducedMotion}
                className="rounded-[30px] p-8 xl:p-10"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePillar.index}
                    initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -16 }}
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    className="min-h-[300px]"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#875A18]">
                      {activePillar.eyebrow}
                    </p>

                    <h3 className="mt-4 font-serif text-5xl font-medium leading-[1.06] tracking-editorial text-[#1F1816] xl:text-[3.4rem]">
                      {activePillar.title}{' '}
                      <span className="block italic text-[#6D1D34]">
                        {activePillar.italicAccent}
                      </span>
                    </h3>

                    <p className="mt-5 font-serif text-2xl leading-snug text-[#1F1816]">
                      {activePillar.summary}
                    </p>

                    <p className="mt-4 text-base leading-relaxed text-[#5C514E]">
                      {activePillar.detail}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </EditorialGlassCard>

              {/* Subtle 3-step Frosted Roadmap Cards */}
              <div className="mt-5 grid grid-cols-3 gap-3.5">
                {SITE_DATA.philosophyPillars.map((pillar, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <EditorialGlassCard
                      key={pillar.index}
                      variant={isCurrent ? 'section' : 'card'}
                      disabledMotion={reducedMotion}
                      className={`rounded-2xl transition-opacity ${
                        isCurrent ? 'opacity-100' : 'opacity-65 hover:opacity-100'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => jumpToChapter(idx)}
                        className="w-full p-4 text-left"
                      >
                        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#875A18]">
                          {pillar.index}
                        </p>
                        <p className="mt-1 font-serif text-base font-medium leading-snug text-[#1F1816]">
                          {pillar.title} {pillar.italicAccent}
                        </p>
                      </button>
                    </EditorialGlassCard>
                  );
                })}
              </div>
            </div>

            {/* Right Sculptural 3D WebGL Arch inside Liquid-Glass Frame */}
            <div className="col-span-5">
              <EditorialGlassCard
                variant="card"
                disabledMotion={reducedMotion}
                className="relative mx-auto aspect-[4/5] w-full max-w-[410px] overflow-hidden rounded-t-[205px] rounded-b-[26px]"
              >
                {/* Quiet architectural arch hairline behind the 3D sculpture */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-5 bottom-5 top-5 z-0 rounded-t-[185px] rounded-b-[18px] border border-[#C88A2E]/30"
                />

                {/* Top frosted chapter indicator pill */}
                <div className="pointer-events-none absolute left-1/2 top-7 z-20 -translate-x-1/2">
                  <EditorialGlassCard
                    variant="pill"
                    interactive={false}
                    className="px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#875A18]"
                  >
                    Chapter {activePillar.index} of 03 · 3D Form
                  </EditorialGlassCard>
                </div>

                {/* Live Interactive Three.js Physical-Transmission Sculpture (with SVG fallback) */}
                <div className="relative z-10 h-full w-full">
                  <Suspense
                    fallback={
                      <PillarSculpturalGraphic
                        activeIndex={activeIndex}
                        reducedMotion={reducedMotion}
                      />
                    }
                  >
                    <PhilosophySculptureCanvas
                      activeIndex={activeIndex}
                      reducedMotion={reducedMotion}
                      fallback={
                        <PillarSculpturalGraphic
                          activeIndex={activeIndex}
                          reducedMotion={reducedMotion}
                        />
                      }
                    />
                  </Suspense>
                </div>

                {/* Bottom Frosted Reflection Caption Plate */}
                <div className="pointer-events-none absolute inset-x-5 bottom-5 z-20">
                  <EditorialGlassCard
                    variant="card"
                    interactive={false}
                    className="rounded-2xl px-5 py-3.5 text-center"
                  >
                    <p className="font-serif text-base italic text-[#1F1816]">
                      “{activePillar.reflectionNote}”
                    </p>
                  </EditorialGlassCard>
                </div>
              </EditorialGlassCard>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Clean Vertical Frosted Editorial Sequence */}
      <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8 lg:hidden">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#875A18]">
          Editorial Philosophy · Helping Women Understand
        </p>
        <h2 className="mt-2 font-serif text-4xl font-medium tracking-editorial text-[#1F1816]">
          Three pillars of <span className="italic text-[#6D1D34]">humanized</span> care
        </h2>

        <div className="mt-10 space-y-5">
          {SITE_DATA.philosophyPillars.map((pillar) => (
            <EditorialGlassCard
              key={pillar.index}
              as="article"
              variant="card"
              disabledMotion={reducedMotion}
              className="rounded-[28px] p-6 sm:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#875A18]">
                  {pillar.eyebrow}
                </span>
                <span className="font-serif text-2xl italic text-[#6D1D34]">
                  {pillar.index}
                </span>
              </div>
              <h3 className="mt-4 font-serif text-3xl font-medium leading-tight text-[#1F1816]">
                {pillar.title}{' '}
                <span className="italic text-[#6D1D34]">{pillar.italicAccent}</span>
              </h3>
              <p className="mt-3 font-serif text-xl leading-snug text-[#1F1816]">
                {pillar.summary}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#5C514E]">
                {pillar.detail}
              </p>
              <p className="mt-5 border-t border-[#E6D9CE]/80 pt-3.5 font-serif text-base italic text-[#6D1D34]">
                “{pillar.reflectionNote}”
              </p>
            </EditorialGlassCard>
          ))}
        </div>
      </div>
    </section>
  );
};
