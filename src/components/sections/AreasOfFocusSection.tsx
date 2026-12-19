import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { SITE_DATA } from '../../data/siteData';
import { EditorialGlassCard } from '../ui/EditorialGlassCard';

interface AreasOfFocusSectionProps {
  onOpenBooking: (focusId?: string) => void;
  reducedMotion: boolean;
}

export const AreasOfFocusSection: React.FC<AreasOfFocusSectionProps> = ({
  onOpenBooking,
  reducedMotion,
}) => {
  const [expandedId, setExpandedId] = useState<string>(SITE_DATA.areasOfFocus[0].id);

  return (
    <section
      id="areas-of-focus"
      aria-labelledby="areas-of-focus-heading"
      className="relative z-10 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Frosted Editorial Index Column */}
          <div className="space-y-6 lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <EditorialGlassCard
              variant="card"
              disabledMotion={reducedMotion}
              className="rounded-[28px] p-6 sm:p-8"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#875A18]">
                Clinical &amp; Educational Scope · 10 Focus Areas
              </p>
              <h2
                id="areas-of-focus-heading"
                className="mt-3 font-serif text-4xl font-medium leading-[1.06] tracking-editorial text-[#1F1816] sm:text-5xl"
              >
                Areas of <span className="italic text-[#6D1D34]">Care</span> &amp; Education
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#5C514E]">
                Every woman’s health journey spans shifting chapters—from first cycle
                questions to PCOS, pregnancy, intimate wellbeing, and lifelong preventive care.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#5C514E]">
                Select any of the ten focus areas to preview how Dr. Amrita approaches the
                conversation and prepare thoughtfully for a 1-on-1 consultation.
              </p>
            </EditorialGlassCard>

            <EditorialGlassCard
              variant="section"
              disabledMotion={reducedMotion}
              className="rounded-[26px] p-6"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#875A18]">
                Not sure which category fits?
              </p>
              <p className="mt-2 font-serif text-xl leading-snug text-[#1F1816]">
                You never need a medical label before asking for clarity.
              </p>
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#6D1D34] px-5 py-2.5 text-xs font-semibold text-[#FAF6F1] transition-colors hover:bg-[#541427]"
              >
                <span>Open Consultation Prep Guide</span>
                <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.8]" />
              </button>
            </EditorialGlassCard>
          </div>

          {/* Right Interactive 10-Area Liquid-Glass Frosted Card Stack */}
          <div className="space-y-3.5 lg:col-span-8">
            {SITE_DATA.areasOfFocus.map((area) => {
              const isOpen = expandedId === area.id;
              return (
                <EditorialGlassCard
                  key={area.id}
                  variant={isOpen ? 'section' : 'card'}
                  disabledMotion={reducedMotion}
                  className="rounded-[24px]"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? '' : area.id)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-7 sm:py-6"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-5">
                      <span className="font-serif text-lg italic text-[#875A18] tabular-nums">
                        {area.number}
                      </span>
                      <div>
                        <span className="block font-serif text-2xl font-medium leading-tight text-[#1F1816] transition-colors group-hover:text-[#6D1D34] sm:text-[1.75rem]">
                          {area.title}
                        </span>
                        <span className="mt-1 inline-block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5C514E]">
                          {area.shortTag}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isOpen
                          ? 'border-[#6D1D34] bg-[#6D1D34] text-[#FAF6F1]'
                          : 'border-[#DFD2C5] bg-[#FAF6F1]/75 text-[#5C514E] group-hover:border-[#6D1D34] group-hover:text-[#6D1D34]'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4 stroke-[1.75]" />
                      ) : (
                        <Plus className="h-4 w-4 stroke-[1.75]" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={reducedMotion ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={reducedMotion ? undefined : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-6 pl-12 sm:px-7 sm:pb-7 sm:pl-16">
                          <p className="max-w-2xl text-sm leading-relaxed text-[#5C514E] sm:text-base">
                            {area.summary}
                          </p>

                          <EditorialGlassCard
                            variant="card"
                            interactive={false}
                            className="mt-5 rounded-2xl p-4 sm:p-5"
                          >
                            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#875A18]">
                              Helpful Questions You Can Bring
                            </p>
                            <ul className="mt-2.5 space-y-2">
                              {area.discussionPrompts.map((prompt) => (
                                <li
                                  key={prompt}
                                  className="flex items-start gap-2.5 text-sm text-[#1F1816]"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C88A2E]"
                                  />
                                  <span>{prompt}</span>
                                </li>
                              ))}
                            </ul>
                          </EditorialGlassCard>

                          <div className="mt-5">
                            <button
                              type="button"
                              onClick={() => onOpenBooking(area.id)}
                              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6D1D34] underline decoration-[#C88A2E] underline-offset-4 transition-colors hover:text-[#541427]"
                            >
                              <span>Prepare &amp; book consultation for this topic</span>
                              <ArrowUpRight className="h-4 w-4 stroke-[1.8]" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </EditorialGlassCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
