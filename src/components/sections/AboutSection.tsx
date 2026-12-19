import React from 'react';
import { ArrowUpRight, BadgeCheck, Calendar, Instagram, ShieldCheck } from 'lucide-react';
import { SITE_DATA } from '../../data/siteData';
import { ScrollReveal } from '../ui/ScrollReveal';
import { BlurText } from '../ui/BlurText';
import { EditorialGlassCard } from '../ui/EditorialGlassCard';

interface AboutSectionProps {
  onOpenBooking: (focusId?: string) => void;
  reducedMotion: boolean;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  onOpenBooking,
  reducedMotion,
}) => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative z-10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Narrative & Qualifications Frosted Column */}
          <ScrollReveal reducedMotion={reducedMotion} className="space-y-8 lg:col-span-7">
            <EditorialGlassCard
              variant="card"
              disabledMotion={reducedMotion}
              className="rounded-[32px] p-7 sm:p-10"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#875A18]">
                About the Doctor · Clinical Trust &amp; Warmth
              </p>
              <h2
                id="about-heading"
                className="mt-3 font-serif text-4xl font-medium leading-[1.06] tracking-editorial text-[#1F1816] sm:text-5xl"
              >
                Meet{' '}
                <span className="italic text-[#6D1D34]">
                  <BlurText text={SITE_DATA.profile.fullName} reducedMotion={reducedMotion} />
                </span>
              </h2>

              <div className="mt-7 space-y-5 text-base leading-relaxed text-[#5C514E]">
                {SITE_DATA.profile.aboutParagraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>
            </EditorialGlassCard>

            {/* Verified Qualifications Liquid-Glass Cards */}
            <div>
              <p className="mb-4 px-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#875A18]">
                Verified Medical Qualifications
              </p>
              <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {SITE_DATA.profile.qualifications.map((q) => (
                  <EditorialGlassCard
                    key={q.code}
                    variant="card"
                    disabledMotion={reducedMotion}
                    className="rounded-2xl px-5 py-5"
                  >
                    <dt className="font-serif text-2xl font-medium text-[#6D1D34]">
                      {q.code}
                    </dt>
                    <dd className="mt-1 text-xs leading-relaxed text-[#5C514E]">
                      {q.label}
                    </dd>
                  </EditorialGlassCard>
                ))}
              </dl>
            </div>
          </ScrollReveal>

          {/* Right Official Studio Portrait (Clear-Rim ONLY) & Verified Practice Dossier */}
          <ScrollReveal
            reducedMotion={reducedMotion}
            delay={0.1}
            className="space-y-6 lg:col-span-5"
          >
            {/* Second Official Studio Portrait — liquid-glass rim ONLY, zero frost over portrait */}
            <EditorialGlassCard
              as="figure"
              variant="clear-rim"
              disabledMotion={reducedMotion}
              className="overflow-hidden rounded-[28px] bg-[#FAF6F1]/75 p-2.5"
            >
              <div className="overflow-hidden rounded-[20px] bg-white">
                <img
                  src={SITE_DATA.profile.studioPortrait.src}
                  alt={SITE_DATA.profile.studioPortrait.alt}
                  width={1598}
                  height={2000}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-3 px-3 pb-1.5 pt-3.5">
                <span className="font-serif text-base font-medium text-[#1F1816]">
                  {SITE_DATA.profile.fullName}
                </span>
                <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#875A18]">
                  {SITE_DATA.profile.qualificationsString}
                </span>
              </figcaption>
            </EditorialGlassCard>

            <EditorialGlassCard
              variant="section"
              disabledMotion={reducedMotion}
              className="rounded-[30px] p-7 sm:p-8"
            >
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#875A18]">
                <ShieldCheck className="h-4 w-4 stroke-[1.75]" />
                <span>Verified Profile &amp; Booking</span>
              </div>

              <h3 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#1F1816]">
                {SITE_DATA.profile.brandName}
              </h3>
              <p className="mt-2 font-serif text-lg italic text-[#6D1D34]">
                “{SITE_DATA.profile.tagline}”
              </p>

              <dl className="mt-7 divide-y divide-[#E4D7CA]/80 border-y border-[#E4D7CA]/80 text-sm">
                <div className="flex items-center justify-between gap-4 py-4">
                  <dt className="text-[#5C514E]">Specialty</dt>
                  <dd className="text-right font-medium text-[#1F1816]">
                    {SITE_DATA.profile.profession}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-4">
                  <dt className="text-[#5C514E]">Location</dt>
                  <dd className="text-right font-medium text-[#1F1816]">
                    {SITE_DATA.profile.country}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-4">
                  <dt className="text-[#5C514E]">Verified Instagram</dt>
                  <dd className="text-right">
                    <a
                      href={SITE_DATA.social.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#6D1D34] hover:text-[#541427]"
                    >
                      <span>{SITE_DATA.social.instagramHandle}</span>
                      <BadgeCheck className="h-4 w-4 stroke-[2]" />
                    </a>
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-4">
                  <dt className="text-[#5C514E]">Management &amp; Collaborations</dt>
                  <dd className="text-right">
                    <a
                      href={SITE_DATA.social.managementUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[#1F1816] hover:text-[#6D1D34]"
                    >
                      <span>{SITE_DATA.social.managementHandle}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.75]" />
                    </a>
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-4">
                  <dt className="text-[#5C514E]">1-on-1 Scheduling</dt>
                  <dd className="text-right font-medium text-[#1F1816]">
                    {SITE_DATA.booking.provider}
                  </dd>
                </div>
              </dl>

              <div className="mt-7 space-y-3">
                <button
                  type="button"
                  onClick={() => onOpenBooking()}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#6D1D34] px-6 py-3.5 text-sm font-semibold text-[#FAF6F1] shadow-soft transition-colors hover:bg-[#541427]"
                >
                  <Calendar className="h-4 w-4 stroke-[1.75]" />
                  <span>{SITE_DATA.booking.prepCtaLabel}</span>
                </button>

                <a
                  href={SITE_DATA.social.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-white/75 bg-[#FAF6F1]/75 px-6 py-3 text-sm font-medium text-[#1F1816] transition-colors hover:border-[#6D1D34] hover:text-[#6D1D34]"
                >
                  <Instagram className="h-4 w-4 stroke-[1.75]" />
                  <span>Follow {SITE_DATA.social.instagramHandle}</span>
                </a>
              </div>
            </EditorialGlassCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
