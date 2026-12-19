import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

interface SectionProgressRailProps {
  onNavigate: (selector: string) => void;
}

const CHAPTERS = [
  { id: 'top', label: 'Intro' },
  { id: 'philosophy', label: 'Philosophy' },
  { id: 'is-this-normal', label: 'Is This Normal?' },
  { id: 'areas-of-focus', label: 'Areas of Care' },
  { id: 'content-hub', label: 'Reels & Video' },
  { id: 'about', label: 'About' },
];

export const SectionProgressRail: React.FC<SectionProgressRailProps> = ({
  onNavigate,
}) => {
  const [activeId, setActiveId] = useState('top');
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const sections = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );

    if (typeof IntersectionObserver !== 'undefined' && sections.length > 0) {
      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (visible[0]?.target.id) {
            setActiveId(visible[0].target.id);
          }
        },
        { rootMargin: '-30% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
      );

      sections.forEach((s) => observer.observe(s));
      return () => observer.disconnect();
    }
  }, []);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Subtle Wide-Desktop Right-Edge Editorial Chapter Rail (2xl+ so zero overlap on laptops) */}
      <aside
        aria-label="Page chapters"
        className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 2xl:flex"
      >
        {CHAPTERS.map((chapter) => {
          const isActive = activeId === chapter.id;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => onNavigate(`#${chapter.id}`)}
              aria-current={isActive ? 'location' : undefined}
              className="group flex items-center gap-2.5 py-0.5"
            >
              <span
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] transition-all ${
                  isActive
                    ? 'bg-[#6D1D34] text-[#FAF6F1] opacity-100'
                    : 'bg-[#FAF6F1]/90 text-[#5C514E] opacity-0 shadow-sm group-hover:opacity-100'
                }`}
              >
                {chapter.label}
              </span>
              <span
                className={`block rounded-full transition-all ${
                  isActive
                    ? 'h-2.5 w-2.5 bg-[#6D1D34] ring-4 ring-[#6D1D34]/15'
                    : 'h-2 w-2 bg-[#CDBFB2] group-hover:bg-[#C88A2E]'
                }`}
              />
            </button>
          );
        })}
      </aside>

      {/* Subtle Desktop Back-to-Top Pill */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => onNavigate('#top')}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-30 hidden h-11 w-11 items-center justify-center rounded-full border border-[#DFD2C5] bg-[#FAF6F1]/95 text-[#1F1816] shadow-soft backdrop-blur-md transition-colors hover:border-[#6D1D34] hover:text-[#6D1D34] sm:inline-flex"
        >
          <ArrowUp className="h-4 w-4 stroke-[1.75]" />
        </button>
      )}
    </>
  );
};
