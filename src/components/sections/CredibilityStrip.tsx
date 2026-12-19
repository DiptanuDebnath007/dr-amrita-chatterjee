import React from 'react';
import { BadgeCheck, ArrowUpRight } from 'lucide-react';
import { SITE_DATA } from '../../data/siteData';
import { EditorialGlassCard } from '../ui/EditorialGlassCard';

interface CredibilityStripProps {
  reducedMotion?: boolean;
}

export const CredibilityStrip: React.FC<CredibilityStripProps> = ({
  reducedMotion = false,
}) => {
  return (
    <section
      aria-label="Verified credentials and community overview"
      className="relative z-10 px-5 py-6 sm:px-8 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <EditorialGlassCard
          variant="section"
          disabledMotion={reducedMotion}
          className="rounded-[28px] px-6 py-7 sm:px-8"
        >
          <div className="grid grid-cols-2 gap-y-6 divide-[#DFD2C5]/75 md:grid-cols-4 md:divide-x">
            <div className="pr-4 md:pr-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#875A18]">
                Credentials
              </p>
              <p className="mt-1.5 font-serif text-xl font-medium text-[#1F1816] sm:text-2xl">
                {SITE_DATA.profile.qualificationsString}
              </p>
              <p className="mt-0.5 text-xs text-[#5C514E]">
                {SITE_DATA.profile.profession}
              </p>
            </div>

            <div className="pl-4 md:px-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#875A18]">
                Community
              </p>
              <p className="mt-1.5 font-serif text-xl font-medium text-[#1F1816] sm:text-2xl">
                {SITE_DATA.social.metrics.followers}{' '}
                <span className="text-base font-normal text-[#5C514E]">
                  {SITE_DATA.social.metrics.followersLabel}
                </span>
              </p>
              <p className="mt-0.5 text-xs text-[#5C514E]">
                {SITE_DATA.social.metrics.posts} {SITE_DATA.social.metrics.postsLabel} ·{' '}
                {SITE_DATA.social.metrics.following}{' '}
                {SITE_DATA.social.metrics.followingLabel}
              </p>
            </div>

            <div className="pr-4 md:px-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#875A18]">
                Platform
              </p>
              <a
                href={SITE_DATA.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-flex items-center gap-1.5 font-serif text-xl font-medium text-[#1F1816] transition-colors hover:text-[#6D1D34] sm:text-2xl"
              >
                <span>{SITE_DATA.profile.brandName}</span>
                <BadgeCheck className="h-4 w-4 shrink-0 text-[#6D1D34] stroke-[2]" />
              </a>
              <p className="mt-0.5 text-xs text-[#5C514E]">
                {SITE_DATA.social.instagramHandle}
              </p>
            </div>

            <div className="pl-4 md:pl-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#875A18]">
                Consultations
              </p>
              <a
                href={SITE_DATA.booking.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-flex items-center gap-1 font-serif text-xl font-medium text-[#6D1D34] transition-colors hover:text-[#541427] sm:text-2xl"
              >
                <span>Book via Calendly</span>
                <ArrowUpRight className="h-4 w-4 stroke-[1.8]" />
              </a>
              <p className="mt-0.5 text-xs text-[#5C514E]">
                Direct 1-on-1 scheduling · {SITE_DATA.profile.country}
              </p>
            </div>
          </div>
        </EditorialGlassCard>
      </div>
    </section>
  );
};
