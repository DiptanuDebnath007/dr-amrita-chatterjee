import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  ShieldCheck,
  X,
} from 'lucide-react';
import { FocusArea, SITE_DATA } from '../../data/siteData';
import { EditorialGlassCard } from '../ui/EditorialGlassCard';

interface ConsultationDrawerProps {
  isOpen: boolean;
  initialFocusId?: string;
  onClose: () => void;
  reducedMotion: boolean;
}

const GENERAL_FOCUS_OPTION: FocusArea = {
  id: 'general-consultation',
  number: '00',
  title: 'General Consultation / Not Sure Yet',
  shortTag: 'Open Conversation',
  summary:
    'Start with a warm, open-ended conversation when your questions span multiple topics or you simply want reassurance.',
  prepChecklist: [
    'Jot down the start date of your last menstrual period (LMP) if relevant.',
    'Write down the 2–3 main questions on your mind so nothing slips away during the call.',
    'Keep a list of any regular medications, supplements, or past health history nearby.',
    'Have recent lab work or ultrasound reports handy if you already have them (completely optional).',
  ],
  discussionPrompts: [
    'Is what I have been noticing recently within the normal range?',
    'What next steps or routine checks make the most sense for me right now?',
  ],
};

export const ConsultationDrawer: React.FC<ConsultationDrawerProps> = ({
  isOpen,
  initialFocusId,
  onClose,
  reducedMotion,
}) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedFocusId, setSelectedFocusId] = useState<string>(
    initialFocusId || SITE_DATA.areasOfFocus[0].id
  );
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!isOpen) return;
    if (initialFocusId) {
      setSelectedFocusId(initialFocusId);
      setStep(2);
    } else {
      setStep(1);
    }
    setCheckedItems({});
  }, [isOpen, initialFocusId]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const selectedFocus = useMemo(() => {
    if (selectedFocusId === GENERAL_FOCUS_OPTION.id) return GENERAL_FOCUS_OPTION;
    return (
      SITE_DATA.areasOfFocus.find((item) => item.id === selectedFocusId) ??
      SITE_DATA.areasOfFocus[0]
    );
  }, [selectedFocusId]);

  const toggleChecklistItem = (key: string) => {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const completedCount = selectedFocus.prepChecklist.filter(
    (_, idx) => checkedItems[`${selectedFocus.id}-${idx}`]
  ).length;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="consultation-drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1F1816]/45 backdrop-blur-[3px]"
          />

          {/* Slide-over Frosted Glass Editorial Drawer */}
          <motion.div
            initial={reducedMotion ? false : { x: '100%' }}
            animate={{ x: 0 }}
            exit={reducedMotion ? undefined : { x: '100%' }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-xl flex-col border-l border-white/80 bg-[#FAF6F1]/90 shadow-2xl backdrop-blur-xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#E5D8CC]/80 bg-[#F7ECE9]/70 px-6 py-5 sm:px-8">
              <div>
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#875A18]">
                  <span>Consultation Prep · Step {step} of 2</span>
                </div>
                <h2
                  id="consultation-drawer-title"
                  className="mt-1.5 font-serif text-3xl font-medium leading-tight text-[#1F1816]"
                >
                  {step === 1
                    ? 'What brings you in today?'
                    : 'Prepare for your session'}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close consultation booking drawer"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DFD2C5] bg-[#FAF6F1]/85 text-[#1F1816] transition-colors hover:border-[#6D1D34] hover:text-[#6D1D34]"
              >
                <X className="h-5 w-5 stroke-[1.6]" />
              </button>
            </div>

            {/* Step Progress Hairline */}
            <div className="h-1 w-full bg-[#EDE5DC]">
              <div
                className="h-full bg-[#6D1D34] transition-all duration-300"
                style={{ width: step === 1 ? '50%' : '100%' }}
              />
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
              <AnimatePresence mode="wait">
                {step === 1 ? (
                  <motion.div
                    key="step-1"
                    initial={reducedMotion ? false : { opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, x: 12 }}
                    transition={{ duration: 0.22 }}
                  >
                    <p className="text-sm leading-relaxed text-[#5C514E]">
                      Select your primary area of focus from Dr. Amrita’s 10 clinical &amp;
                      educational specialties. We’ll tailor a gentle, practical checklist to
                      help you get the most out of your Calendly session.
                    </p>

                    <div className="mt-5 grid grid-cols-1 gap-2.5">
                      {[...SITE_DATA.areasOfFocus, GENERAL_FOCUS_OPTION].map((area) => {
                        const isSelected = selectedFocusId === area.id;
                        return (
                          <EditorialGlassCard
                            key={area.id}
                            variant={isSelected ? 'section' : 'card'}
                            disabledMotion={reducedMotion}
                            className="rounded-2xl"
                          >
                            <button
                              type="button"
                              onClick={() => setSelectedFocusId(area.id)}
                              aria-pressed={isSelected}
                              className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
                            >
                              <div className="flex items-baseline gap-3">
                                <span className="font-serif text-sm italic text-[#875A18] tabular-nums">
                                  {area.number}
                                </span>
                                <div>
                                  <p className="text-sm font-semibold leading-snug text-[#1F1816]">
                                    {area.title}
                                  </p>
                                  <p className="text-xs text-[#5C514E]">{area.shortTag}</p>
                                </div>
                              </div>
                              <span
                                className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                                  isSelected
                                    ? 'border-[#6D1D34] bg-[#6D1D34] text-[#FAF6F1]'
                                    : 'border-[#D4C6B8]'
                                }`}
                              >
                                {isSelected && <Check className="h-3 w-3 stroke-[2.4]" />}
                              </span>
                            </button>
                          </EditorialGlassCard>
                        );
                      })}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="step-2"
                    initial={reducedMotion ? false : { opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, x: -12 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-6"
                  >
                    {/* Selected Topic Summary */}
                    <EditorialGlassCard
                      variant="section"
                      disabledMotion={reducedMotion}
                      className="rounded-3xl p-5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#875A18]">
                          Selected Focus
                        </span>
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="text-xs font-semibold text-[#6D1D34] underline underline-offset-4 hover:text-[#541427]"
                        >
                          Change topic
                        </button>
                      </div>
                      <h3 className="mt-1.5 font-serif text-2xl font-medium text-[#1F1816]">
                        {selectedFocus.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#5C514E]">
                        {selectedFocus.summary}
                      </p>
                    </EditorialGlassCard>

                    {/* Interactive Checkable Prep Checklist */}
                    <div>
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#875A18]">
                          How to Prepare (Optional Checklist)
                        </h4>
                        <span className="text-xs font-medium text-[#5C514E] tabular-nums">
                          {completedCount}/{selectedFocus.prepChecklist.length} ready
                        </span>
                      </div>

                      <ul className="mt-3 space-y-2.5">
                        {selectedFocus.prepChecklist.map((item, idx) => {
                          const key = `${selectedFocus.id}-${idx}`;
                          const checked = Boolean(checkedItems[key]);
                          return (
                            <li key={key}>
                              <EditorialGlassCard
                                variant={checked ? 'section' : 'card'}
                                disabledMotion={reducedMotion}
                                className="rounded-2xl"
                              >
                                <button
                                  type="button"
                                  onClick={() => toggleChecklistItem(key)}
                                  aria-pressed={checked}
                                  className="flex w-full items-start gap-3 p-3.5 text-left"
                                >
                                  <CheckCircle2
                                    className={`mt-0.5 h-4 w-4 shrink-0 stroke-[1.8] transition-colors ${
                                      checked ? 'text-[#6D1D34]' : 'text-[#B5A599]'
                                    }`}
                                  />
                                  <span
                                    className={`text-sm leading-relaxed ${
                                      checked
                                        ? 'text-[#5C514E] line-through'
                                        : 'text-[#1F1816]'
                                    }`}
                                  >
                                    {item}
                                  </span>
                                </button>
                              </EditorialGlassCard>
                            </li>
                          );
                        })}
                      </ul>
                    </div>

                    {/* Suggested Prompts */}
                    <EditorialGlassCard
                      variant="card"
                      interactive={false}
                      className="rounded-2xl p-4"
                    >
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#875A18]">
                        Questions You Might Want to Ask
                      </p>
                      <ul className="mt-2.5 space-y-2">
                        {selectedFocus.discussionPrompts.map((prompt) => (
                          <li
                            key={prompt}
                            className="flex items-start gap-2.5 text-sm italic text-[#5C514E]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C88A2E]"
                            />
                            <span>“{prompt}”</span>
                          </li>
                        ))}
                      </ul>
                    </EditorialGlassCard>

                    {/* Honest Booking Note */}
                    <EditorialGlassCard
                      variant="section"
                      interactive={false}
                      className="flex items-start gap-2.5 rounded-2xl p-4 text-xs leading-relaxed text-[#5C514E]"
                    >
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#6D1D34] stroke-[1.75]" />
                      <p>
                        Clicking below takes you directly to Dr. Amrita Chatterjee’s
                        official Calendly page (
                        <span className="font-medium text-[#1F1816]">
                          calendly.com/thegynaegiggles
                        </span>
                        ) to view live availability and confirm your 1-on-1 slot.
                      </p>
                    </EditorialGlassCard>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Sticky Footer Actions */}
            <div className="border-t border-[#E5D8CC]/80 bg-[#FAF6F1]/85 px-6 py-4 backdrop-blur-md sm:px-8">
              {step === 1 ? (
                <div className="flex items-center justify-between gap-3">
                  <a
                    href={SITE_DATA.booking.calendlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#5C514E] underline underline-offset-4 hover:text-[#6D1D34]"
                  >
                    Skip to Calendly
                  </a>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#6D1D34] px-6 py-3 text-sm font-semibold text-[#FAF6F1] transition-colors hover:bg-[#541427]"
                  >
                    <span>See Prep Guide</span>
                    <ArrowRight className="h-4 w-4 stroke-[1.8]" />
                  </button>
                </div>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD2C5] bg-[#FAF6F1]/80 px-4 py-2.5 text-xs font-semibold text-[#1F1816] transition-colors hover:border-[#6D1D34] hover:text-[#6D1D34]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5 stroke-[1.8]" />
                    <span>Back</span>
                  </button>

                  <a
                    href={SITE_DATA.booking.calendlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#6D1D34] px-6 py-3.5 text-sm font-semibold text-[#FAF6F1] shadow-soft transition-colors hover:bg-[#541427] sm:flex-initial"
                  >
                    <Calendar className="h-4 w-4 stroke-[1.75]" />
                    <span>Continue to Calendly Booking</span>
                    <ArrowUpRight className="h-4 w-4 stroke-[1.8]" />
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
