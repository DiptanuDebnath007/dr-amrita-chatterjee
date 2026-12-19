import React from 'react';
import { ArrowUpRight, BadgeCheck, Calendar } from 'lucide-react';
import { SITE_DATA } from '../../data/siteData';
import { MagneticButton } from '../ui/MagneticButton';
import { BlurText } from '../ui/BlurText';
import { EditorialGlassCard } from '../ui/EditorialGlassCard';

interface ClosingCtaSectionProps {
  onOpenBooking: (focusId?: string) => void;
  reducedMotion: boolean;
}

export const ClosingCtaSection: React.FC<ClosingCtaSectionProps> = ({
  onOpenBooking,
  reducedMotion,
}) => {
  return (
    <section
      aria-labelledby="closing-cta-heading"
      className="relative z-10 px-5 py-12 sm:px-8 sm:py-16 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <EditorialGlassCard
          variant="burgundy"
          disabledMotion={reducedMotion}
          className="overflow-hidden rounded-[36px] px-6 py-16 text-center text-[#FAF6F1] sm:px-12 sm:py-24"
        >
          {/* Subtle architectural botanical linework */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 480"
            fill="none"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
            preserveAspectRatio="xMidYMid slice"
          >
            <circle cx="1050" cy="80" r="260" stroke="#C88A2E" strokeWidth="1" />
            <circle cx="130" cy="420" r="220" stroke="#FAF6F1" strokeWidth="0.8" />
            <path
              d="M0 380 C 320 260, 660 440, 1200 180"
              stroke="#C88A2E"
              strokeWidth="1"
            />
          </svg>

          <div className="relative z-10 mx-auto max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F1D5B0]">
              Personalized Clinical Conversation · {SITE_DATA.profile.fullName}
            </p>

            <h2
              id="closing-cta-heading"
              className="mt-4 font-serif text-4xl font-medium leading-[1.08] tracking-editorial text-[#FAF6F1] sm:text-5xl lg:text-6xl"
            >
              <BlurText text="Still wondering," reducedMotion={reducedMotion} />{' '}
              <span className="italic text-[#F4D9B7]">“Is This Normal?”</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#F5E6E1] sm:text-lg">
              Bring your questions, your cycle notes, and your peace of mind. Walk through
              our quick 2-step consultation prep guide and schedule your 1-on-1 session on
              Calendly.
            </p>

            <div className="mt-9 flex items-center justify-center">
              <MagneticButton
                disabledMotion={reducedMotion}
                onClick={() => onOpenBooking()}
                className="rounded-full bg-[#FAF6F1] px-8 py-4 text-sm font-semibold text-[#6D1D34] shadow-editorial transition-colors hover:bg-[#F7ECE9]"
              >
                <Calendar className="mr-2 h-4 w-4 stroke-[1.8]" />
                <span>{SITE_DATA.booking.prepCtaLabel}</span>
                <ArrowUpRight className="ml-2 h-4 w-4 stroke-[1.8]" />
              </MagneticButton>
            </div>

            {/* Verified Social & Management Strip */}
            <div className="mt-10 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 rounded-full border border-[#FAF6F1]/20 bg-[#FAF6F1]/10 px-5 py-2.5 text-xs text-[#F5E6E1] backdrop-blur-sm">
              <span className="inline-flex items-center gap-1 font-semibold text-[#FAF6F1]">
                {SITE_DATA.social.instagramHandle}
                <BadgeCheck className="h-3.5 w-3.5 text-[#F4D9B7] stroke-[2.2]" />
              </span>
              <span aria-hidden="true">•</span>
              <span>Verified</span>
              <span aria-hidden="true">•</span>
              <span>
                {SITE_DATA.social.metrics.followers}{' '}
                {SITE_DATA.social.metrics.followersLabel}
              </span>
              <span aria-hidden="true">•</span>
              <span>
                {SITE_DATA.social.metrics.posts} {SITE_DATA.social.metrics.postsLabel}
              </span>
              <span aria-hidden="true">•</span>
              <span>
                {SITE_DATA.social.metrics.following}{' '}
                {SITE_DATA.social.metrics.followingLabel}
              </span>
              <span aria-hidden="true">•</span>
              <span>Managed by {SITE_DATA.social.managementHandle}</span>
            </div>
          </div>
        </EditorialGlassCard>
      </div>
    </section>
  );
};
