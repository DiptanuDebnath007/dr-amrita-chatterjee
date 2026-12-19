import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Calendar, Menu, X } from 'lucide-react';
import { SITE_DATA } from '../../data/siteData';
import { MagneticButton } from '../ui/MagneticButton';
import { GlassSurface } from '../ui/GlassSurface';
import { EditorialGlassCard } from '../ui/EditorialGlassCard';

interface NavbarProps {
  onOpenBooking: (focusId?: string) => void;
  onNavigate: (selector: string) => void;
  reducedMotion: boolean;
  canRefract: boolean;
}

const NAV_LINKS = [
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Is This Normal?', href: '#is-this-normal' },
  { label: 'Areas of Care', href: '#areas-of-focus' },
  { label: 'Reels & Series', href: '#content-hub' },
  { label: 'About', href: '#about' },
];

export const Navbar: React.FC<NavbarProps> = ({
  onOpenBooking,
  onNavigate,
  reducedMotion,
  canRefract,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [showMobileBar, setShowMobileBar] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        const y = window.scrollY;
        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight || 1;
        setScrolled(y > 24);
        setShowMobileBar(y > 460);
        setProgress(Math.min(1, Math.max(0, y / maxScroll)));
        rafId = 0;
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
        {/* GPU-composited top-edge reading progress hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#6D1D34] via-[#8A304A] to-[#C88A2E]"
          style={{
            transform: `scaleX(${progress})`,
            willChange: 'transform',
          }}
        />

        <div className="pointer-events-auto mx-auto max-w-7xl">
          <GlassSurface
            borderRadius={999}
            refraction={canRefract}
            className={`transition-shadow duration-300 ${
              scrolled ? 'shadow-editorial' : 'shadow-soft'
            }`}
          >
            <div className="flex items-center justify-between px-5 py-2.5 sm:px-7 sm:py-3">
              {/* Editorial Wordmark */}
              <a
                href="#top"
                onClick={(e) => handleLinkClick(e, '#top')}
                className="group flex flex-col leading-none"
              >
                <span className="font-serif text-xl font-semibold tracking-tight text-[#1F1816] sm:text-2xl">
                  {SITE_DATA.profile.brandName}
                </span>
                <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5C514E] transition-colors group-hover:text-[#6D1D34]">
                  {SITE_DATA.profile.fullName}
                </span>
              </a>

              {/* Desktop Navigation */}
              <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className="relative py-1 text-sm font-medium text-[#5C514E] transition-colors hover:text-[#1F1816] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-full after:origin-right after:scale-x-0 after:bg-[#6D1D34] after:transition-transform after:duration-300 hover:after:origin-left hover:after:scale-x-100"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              {/* Primary CTA & Mobile Toggle */}
              <div className="flex items-center gap-2.5">
                <MagneticButton
                  disabledMotion={reducedMotion}
                  onClick={() => onOpenBooking()}
                  className="hidden rounded-full bg-[#6D1D34] px-5 py-2.5 text-sm font-medium text-[#FAF6F1] shadow-soft transition-colors hover:bg-[#541427] sm:inline-flex"
                >
                  <span>{SITE_DATA.booking.primaryCtaLabel}</span>
                  <ArrowUpRight className="ml-1.5 h-4 w-4 stroke-[1.75]" />
                </MagneticButton>

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((prev) => !prev)}
                  aria-expanded={mobileMenuOpen}
                  aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DFD4C8] bg-[#FAF6F1]/80 text-[#1F1816] transition-colors hover:border-[#6D1D34] hover:text-[#6D1D34] lg:hidden"
                >
                  {mobileMenuOpen ? (
                    <X className="h-5 w-5 stroke-[1.6]" />
                  ) : (
                    <Menu className="h-5 w-5 stroke-[1.6]" />
                  )}
                </button>
              </div>
            </div>
          </GlassSurface>
        </div>
      </header>

      {/* Mobile Full-Height Frosted Editorial Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.22 }}
            className="fixed inset-0 z-50 flex flex-col bg-[#FAF6F1]/92 px-6 pb-8 pt-5 backdrop-blur-xl lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className="flex items-center justify-between border-b border-[#EDE5DC] pb-4">
              <div>
                <p className="font-serif text-xl font-semibold text-[#1F1816]">
                  {SITE_DATA.profile.brandName}
                </p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#5C514E]">
                  {SITE_DATA.profile.qualificationsString}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#EDE5DC] bg-[#FAF6F1]/80 text-[#1F1816]"
              >
                <X className="h-5 w-5 stroke-[1.6]" />
              </button>
            </div>

            <nav className="mt-8 flex flex-1 flex-col justify-center gap-4">
              {NAV_LINKS.map((item, idx) => (
                <EditorialGlassCard
                  key={item.href}
                  variant="card"
                  disabledMotion={reducedMotion}
                  className="rounded-2xl"
                >
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className="group flex items-baseline justify-between px-5 py-4"
                  >
                    <span className="font-serif text-2xl font-medium text-[#1F1816] transition-colors group-hover:text-[#6D1D34]">
                      {item.label}
                    </span>
                    <span className="text-xs font-medium text-[#875A18]">
                      0{idx + 1}
                    </span>
                  </a>
                </EditorialGlassCard>
              ))}
            </nav>

            <div className="space-y-3 border-t border-[#EDE5DC] pt-5">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#6D1D34] px-6 py-3.5 text-sm font-semibold text-[#FAF6F1]"
              >
                <Calendar className="h-4 w-4 stroke-[1.75]" />
                {SITE_DATA.booking.prepCtaLabel}
              </button>
              <a
                href={SITE_DATA.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-1.5 rounded-full border border-[#DFD4C8] bg-[#FAF6F1]/75 px-5 py-3 text-sm font-medium text-[#1F1816]"
              >
                Follow {SITE_DATA.social.instagramHandle}
                <ArrowUpRight className="h-4 w-4 stroke-[1.6]" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile-First Subtle Bottom Glass Conversion Pill */}
      <AnimatePresence>
        {showMobileBar && !mobileMenuOpen && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-4 bottom-4 z-30 sm:hidden"
          >
            <EditorialGlassCard
              variant="pill"
              disabledMotion
              className="flex items-center justify-between gap-3 p-2 pl-4"
            >
              <div className="min-w-0">
                <p className="truncate font-serif text-sm font-semibold text-[#1F1816]">
                  1-on-1 Consultation
                </p>
                <p className="truncate text-[11px] text-[#5C514E]">
                  {SITE_DATA.profile.fullName}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#6D1D34] px-4 py-2.5 text-xs font-semibold text-[#FAF6F1]"
              >
                Book Now
                <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.8]" />
              </button>
            </EditorialGlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
