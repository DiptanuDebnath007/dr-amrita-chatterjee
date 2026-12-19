import React, { Suspense, lazy, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ArrowUpRight, BadgeCheck, Calendar } from 'lucide-react';
import { SITE_DATA } from '../../data/siteData';
import { MagneticButton } from '../ui/MagneticButton';
import { PortraitFrame } from '../ui/PortraitFrame';
import { GlassSurface } from '../ui/GlassSurface';
import { EditorialGlassCard } from '../ui/EditorialGlassCard';

const HeroSilkCanvas = lazy(() =>
  import('../three/HeroSilkCanvas').then((mod) => ({ default: mod.HeroSilkCanvas }))
);

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onOpenBooking: (focusId?: string) => void;
  onNavigate: (selector: string) => void;
  reducedMotion: boolean;
  canRefract: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenBooking,
  onNavigate,
  reducedMotion,
  canRefract,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });

      if (reducedMotion) return;

      gsap.from('.hero-reveal-line', {
        yPercent: 105,
        opacity: 0,
        duration: 1.05,
        stagger: 0.11,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.hero-fade-up', {
        y: 22,
        opacity: 0,
        duration: 0.85,
        stagger: 0.09,
        delay: 0.25,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      if (portraitWrapRef.current) {
        gsap.to(portraitWrapRef.current, {
          y: -34,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      }
    }, sectionEl);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[94vh] items-center overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-36 lg:pt-32"
    >
      {/* Full-bleed WebGL silk & frosted-ceramic organic canvas */}
      <Suspense
        fallback={
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 bg-[#FAF6F1]"
          />
        }
      >
        <HeroSilkCanvas
          scrollProgressRef={scrollProgressRef}
          reducedMotion={reducedMotion}
        />
      </Suspense>

      <div
        aria-hidden="true"
        className="editorial-grain pointer-events-none absolute inset-0 z-[1]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Left Column */}
          <div className="lg:col-span-7">
            <div className="hero-fade-up inline-block">
              <GlassSurface borderRadius={999} refraction={canRefract}>
                <div className="inline-flex items-center gap-2.5 px-4 py-1.5">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[#C88A2E]"
                  />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5C514E]">
                    {SITE_DATA.profile.profession} · {SITE_DATA.profile.country}
                  </span>
                </div>
              </GlassSurface>
            </div>

            <h1 className="mt-7 font-serif text-[clamp(2.85rem,6vw,5.4rem)] font-medium leading-[1.02] tracking-editorial text-[#1F1816]">
              <span className="reveal-mask block">
                <span className="hero-reveal-line block">Helping Women</span>
              </span>
              <span className="reveal-mask block">
                <span className="hero-reveal-line block">
                  Understand <span className="font-normal text-[#C88A2E]">—</span>
                </span>
              </span>
              <span className="reveal-mask block">
                <span className="hero-reveal-line block italic text-[#6D1D34]">
                  Is This Normal?
                </span>
              </span>
            </h1>

            <p className="hero-fade-up mt-7 max-w-xl text-base leading-relaxed text-[#5C514E] sm:text-lg">
              {SITE_DATA.profile.heroIntro}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="hero-fade-up mt-9 flex flex-wrap items-center gap-4">
              <MagneticButton
                disabledMotion={reducedMotion}
                onClick={() => onOpenBooking()}
                className="rounded-full bg-[#6D1D34] px-7 py-4 text-sm font-semibold text-[#FAF6F1] shadow-soft transition-colors hover:bg-[#541427]"
              >
                <Calendar className="mr-2 h-4 w-4 stroke-[1.75]" />
                <span>{SITE_DATA.booking.prepCtaLabel}</span>
                <ArrowUpRight className="ml-2 h-4 w-4 stroke-[1.75]" />
              </MagneticButton>

              <EditorialGlassCard
                variant="pill"
                disabledMotion={reducedMotion}
                className="inline-block"
              >
                <button
                  type="button"
                  onClick={() => onNavigate('#is-this-normal')}
                  className="group inline-flex items-center gap-2 rounded-full px-6 py-4 text-sm font-medium text-[#1F1816] transition-colors hover:text-[#6D1D34]"
                >
                  <span>Explore “Is This Normal?”</span>
                  <ArrowDownRight className="h-4 w-4 stroke-[1.6] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </button>
              </EditorialGlassCard>
            </div>

            {/* Verified Credentials & Community Frosted Glass Card */}
            <div className="hero-fade-up mt-10 max-w-xl">
              <EditorialGlassCard
                variant="card"
                disabledMotion={reducedMotion}
                className="grid grid-cols-1 gap-5 rounded-[26px] p-5 sm:grid-cols-2 sm:p-6"
              >
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#875A18]">
                    Medical Qualifications
                  </p>
                  <p className="mt-1 font-serif text-xl font-medium text-[#1F1816]">
                    {SITE_DATA.profile.qualificationsString}
                  </p>
                </div>
                <div className="sm:border-l sm:border-[#E4D7CA]/80 sm:pl-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#875A18]">
                    Verified Community
                  </p>
                  <a
                    href={SITE_DATA.social.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F1816] transition-colors hover:text-[#6D1D34]"
                  >
                    <span>{SITE_DATA.social.instagramHandle}</span>
                    <BadgeCheck
                      aria-label="Verified account"
                      className="h-4 w-4 text-[#6D1D34] stroke-[2]"
                    />
                    <span className="font-normal text-[#5C514E]">
                      · {SITE_DATA.social.metrics.followers}
                    </span>
                  </a>
                </div>
              </EditorialGlassCard>
            </div>
          </div>

          {/* Editorial Right Column — Arched Portrait with Liquid-Glass Outer Rim */}
          <div className="lg:col-span-5">
            <div ref={portraitWrapRef} className="hero-fade-up will-change-transform">
              <PortraitFrame reducedMotion={reducedMotion} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
