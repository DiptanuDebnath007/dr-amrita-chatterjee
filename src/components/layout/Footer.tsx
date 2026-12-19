import React from 'react';
import { ArrowUpRight, BadgeCheck } from 'lucide-react';
import { SITE_DATA } from '../../data/siteData';
import { EditorialGlassCard } from '../ui/EditorialGlassCard';

interface FooterProps {
  onNavigate: (selector: string) => void;
  onOpenBooking: (focusId?: string) => void;
  reducedMotion?: boolean;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenBooking,
  reducedMotion = false,
}) => {
  const year = new Date().getFullYear();

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <footer className="relative z-10 px-5 pb-24 pt-6 sm:px-8 sm:pb-12 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <EditorialGlassCard
          variant="section"
          disabledMotion={reducedMotion}
          className="rounded-[34px] p-7 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 gap-10 border-b border-[#E5D8CC]/80 pb-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-serif text-3xl font-medium text-[#1F1816]">
                {SITE_DATA.profile.brandName}
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#875A18]">
                {SITE_DATA.profile.fullName} · {SITE_DATA.profile.qualificationsString}
              </p>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#5C514E]">
                {SITE_DATA.profile.profession} ({SITE_DATA.profile.country}).{' '}
                <em>“{SITE_DATA.profile.tagline}”</em>
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#875A18]">
                Explore
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#5C514E]">
                <li>
                  <a
                    href="#philosophy"
                    onClick={(e) => handleLink(e, '#philosophy')}
                    className="hover:text-[#6D1D34]"
                  >
                    Philosophy
                  </a>
                </li>
                <li>
                  <a
                    href="#is-this-normal"
                    onClick={(e) => handleLink(e, '#is-this-normal')}
                    className="hover:text-[#6D1D34]"
                  >
                    “Is This Normal?” Explorer
                  </a>
                </li>
                <li>
                  <a
                    href="#areas-of-focus"
                    onClick={(e) => handleLink(e, '#areas-of-focus')}
                    className="hover:text-[#6D1D34]"
                  >
                    Areas of Focus (10)
                  </a>
                </li>
                <li>
                  <a
                    href="#content-hub"
                    onClick={(e) => handleLink(e, '#content-hub')}
                    className="hover:text-[#6D1D34]"
                  >
                    Reels &amp; Series Hub
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    onClick={(e) => handleLink(e, '#about')}
                    className="hover:text-[#6D1D34]"
                  >
                    About Dr. Amrita
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <EditorialGlassCard
                variant="card"
                disabledMotion={reducedMotion}
                className="rounded-3xl p-5"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#875A18]">
                  Verified Social &amp; Representation
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs text-[#5C514E]">
                  <span className="inline-flex items-center gap-1 font-semibold text-[#1F1816]">
                    {SITE_DATA.social.instagramHandle}
                    <BadgeCheck className="h-3.5 w-3.5 text-[#6D1D34] stroke-[2.2]" />
                  </span>
                  <span>· Verified ·</span>
                  <span>
                    {SITE_DATA.social.metrics.followers}{' '}
                    {SITE_DATA.social.metrics.followersLabel}
                  </span>
                  <span>·</span>
                  <span>
                    {SITE_DATA.social.metrics.posts}{' '}
                    {SITE_DATA.social.metrics.postsLabel}
                  </span>
                  <span>·</span>
                  <span>
                    {SITE_DATA.social.metrics.following}{' '}
                    {SITE_DATA.social.metrics.followingLabel}
                  </span>
                </div>

                <ul className="mt-4 space-y-2.5 border-t border-[#E6D9CE]/80 pt-4 text-sm">
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenBooking()}
                      className="inline-flex items-center gap-1 font-semibold text-[#6D1D34] hover:text-[#541427]"
                    >
                      <span>Consultation Prep &amp; Calendly Booking</span>
                      <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.8]" />
                    </button>
                  </li>
                  <li>
                    <a
                      href={SITE_DATA.social.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#1F1816] hover:text-[#6D1D34]"
                    >
                      <span>Instagram: {SITE_DATA.social.instagramHandle}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.6]" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={SITE_DATA.social.managementUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#5C514E] hover:text-[#6D1D34]"
                    >
                      <span>Management: {SITE_DATA.social.managementHandle}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.6]" />
                    </a>
                  </li>
                </ul>
              </EditorialGlassCard>
            </div>
          </div>

          {/* Bottom Frosted Medical Disclaimer & Copyright */}
          <div className="mt-7 space-y-4">
            <EditorialGlassCard
              variant="card"
              interactive={false}
              className="rounded-2xl px-5 py-4 text-xs leading-relaxed text-[#5C514E]"
            >
              {SITE_DATA.booking.disclaimer}
            </EditorialGlassCard>

            <div className="flex flex-col justify-between gap-2 px-1 text-xs text-[#5C514E] sm:flex-row">
              <p>
                © {year} {SITE_DATA.profile.fullName} · {SITE_DATA.profile.brandName}. All
                rights reserved.
              </p>
              <p>Crafted with clinical clarity &amp; human warmth.</p>
            </div>
          </div>
        </EditorialGlassCard>
      </div>
    </footer>
  );
};
