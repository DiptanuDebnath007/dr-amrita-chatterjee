import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Info,
  Layers,
  LayoutGrid,
  RotateCw,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { MythTruthCard, NormalCategory, SITE_DATA } from '../../data/siteData';
import { TiltCard } from '../ui/TiltCard';
import { BlurText } from '../ui/BlurText';
import { EditorialGlassCard } from '../ui/EditorialGlassCard';
import { FlipCard } from '../ui/FlipCard';

interface IsThisNormalExplorerProps {
  onOpenBooking: (focusId?: string) => void;
  reducedMotion: boolean;
}

type FilterChoice = 'All Topics' | NormalCategory;

export const IsThisNormalExplorer: React.FC<IsThisNormalExplorerProps> = ({
  onOpenBooking,
  reducedMotion,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<FilterChoice>('All Topics');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'deck' | 'grid'>('deck');
  const [deckIndex, setDeckIndex] = useState(0);
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  const filteredCards = useMemo(() => {
    const byCategory =
      selectedCategory === 'All Topics'
        ? SITE_DATA.mythTruthCards
        : SITE_DATA.mythTruthCards.filter((card) => card.category === selectedCategory);

    const q = searchQuery.trim().toLowerCase();
    if (!q) return byCategory;

    return byCategory.filter(
      (card) =>
        card.question.toLowerCase().includes(q) ||
        card.commonMyth.toLowerCase().includes(q) ||
        card.stigmaFreeTruth.toLowerCase().includes(q) ||
        card.category.toLowerCase().includes(q)
    );
  }, [selectedCategory, searchQuery]);

  const safeDeckIndex = deckIndex >= filteredCards.length ? 0 : deckIndex;
  const activeCard = filteredCards[safeDeckIndex] ?? filteredCards[0];

  const handleSelectCategory = (cat: FilterChoice) => {
    setSelectedCategory(cat);
    setDeckIndex(0);
  };

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const goPrev = () => {
    setDeckIndex((prev) => (prev - 1 + filteredCards.length) % filteredCards.length);
  };

  const goNext = () => {
    setDeckIndex((prev) => (prev + 1) % filteredCards.length);
  };

  /** Renders unified FlipCard: Warm Ivory frosted front + Deep Burgundy frosted back */
  const renderMythFlipCard = (card: MythTruthCard, isDeck: boolean) => {
    const isFlipped = Boolean(flippedIds[card.id]);

    const frontContent = (
      <>
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5D9CD] bg-[#F7ECE9]/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6D1D34]">
              {card.category}
            </span>
            <span className="text-xs font-medium text-[#875A18]">
              {card.reassuranceTag}
            </span>
          </div>

          <div className="mt-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5C514E]">
              The Question Women Ask
            </p>
            <h3
              className={`mt-2.5 font-serif font-medium leading-[1.14] text-[#1F1816] ${
                isDeck ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-[1.6rem]'
              }`}
            >
              {card.question}
            </h3>

            <div className="mt-5 rounded-2xl border border-white/75 bg-[#F7ECE9]/65 p-4 sm:p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#875A18]">
                Common Misconception
              </p>
              <p className="mt-1.5 font-serif text-lg italic leading-snug text-[#5C514E]">
                {card.commonMyth}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6D9CE]/80 pt-5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleFlip(card.id);
            }}
            aria-pressed={isFlipped}
            className="inline-flex items-center gap-2 rounded-full bg-[#6D1D34] px-5 py-2.5 text-xs font-semibold text-[#FAF6F1] shadow-soft transition-colors hover:bg-[#541427] sm:text-sm"
          >
            <RotateCw className="h-3.5 w-3.5 stroke-[1.8]" />
            <span>Flip for Clinical Perspective</span>
          </button>
          <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#875A18]">
            Tap card to flip
          </span>
        </div>
      </>
    );

    const backContent = (
      <>
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF6F1]/25 bg-[#FAF6F1]/14 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FAF6F1]">
              {card.category}
            </span>
            <span className="text-xs font-medium text-[#F4D9B7]">
              Stigma-Free Perspective
            </span>
          </div>

          <div className="mt-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F4D9B7]">
              What Helps to Know
            </p>
            <p
              className={`mt-2.5 leading-relaxed text-[#FAF6F1] ${
                isDeck ? 'text-base sm:text-lg' : 'text-sm sm:text-[15px]'
              }`}
            >
              {card.stigmaFreeTruth}
            </p>

            <div className="mt-5 rounded-2xl border border-[#FAF6F1]/20 bg-[#FAF6F1]/10 p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F4D9B7]">
                When to Check In
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#F5E6E1]">
                {card.whenToConsult}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#FAF6F1]/20 pt-5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleFlip(card.id);
            }}
            aria-pressed={isFlipped}
            className="inline-flex items-center gap-2 rounded-full border border-[#FAF6F1]/35 bg-[#FAF6F1]/10 px-4 py-2 text-xs font-semibold text-[#FAF6F1] transition-colors hover:bg-[#FAF6F1]/20 sm:text-sm"
          >
            <RotateCw className="h-3.5 w-3.5 stroke-[1.8]" />
            <span>Flip Back</span>
          </button>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenBooking(card.focusAreaId);
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF6F1] px-4 py-2 text-xs font-semibold text-[#6D1D34] transition-colors hover:bg-[#F7ECE9] sm:text-sm"
            >
              <span>Prep 1-on-1</span>
              <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.9]" />
            </button>

            <a
              href={SITE_DATA.booking.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#F4D9B7] underline decoration-[#C88A2E] underline-offset-4 transition-colors hover:text-[#FAF6F1]"
            >
              <span>Book on Calendly</span>
              <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.8]" />
            </a>
          </div>
        </div>
      </>
    );

    return (
      <FlipCard
        isFlipped={isFlipped}
        onFlip={() => toggleFlip(card.id)}
        frontContent={frontContent}
        backContent={backContent}
        reducedMotion={reducedMotion}
        minHeightClass={isDeck ? 'min-h-[430px]' : 'min-h-[395px]'}
        paddingClass={isDeck ? 'p-6 sm:p-10' : 'p-6'}
      />
    );
  };

  return (
    <section
      id="is-this-normal"
      aria-labelledby="is-this-normal-heading"
      className="relative z-10 px-5 py-14 sm:px-8 sm:py-20 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <EditorialGlassCard
          variant="section"
          disabledMotion={reducedMotion}
          className="rounded-[34px] p-6 sm:p-10 lg:p-12"
        >
          {/* Header Row */}
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#875A18]">
                <Sparkles className="h-3.5 w-3.5 stroke-[1.8]" />
                <span>Interactive Explorer · Judgment-Free Education</span>
              </div>
              <h2
                id="is-this-normal-heading"
                className="mt-3 font-serif text-4xl font-medium leading-[1.06] tracking-editorial text-[#1F1816] sm:text-5xl lg:text-6xl"
              >
                “<span className="italic text-[#6D1D34]">Is This Normal?</span>”
                <span className="mt-1 block text-3xl font-normal text-[#5C514E] sm:text-4xl">
                  <BlurText
                    text="Myth vs. Truth Card Explorer"
                    reducedMotion={reducedMotion}
                  />
                </span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5C514E]">
                Choose a topic women frequently wonder about in silence. Flip any frosted
                card for a warm, stigma-free clinical perspective—and step directly into
                your 1-on-1 consultation if it resonates.
              </p>
            </div>

            {/* Deck vs Grid View Switcher */}
            <EditorialGlassCard
              variant="pill"
              disabledMotion={reducedMotion}
              className="inline-flex self-start p-1 lg:self-end"
            >
              <div role="group" aria-label="Card display layout" className="inline-flex">
                <button
                  type="button"
                  onClick={() => setViewMode('deck')}
                  aria-pressed={viewMode === 'deck'}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    viewMode === 'deck'
                      ? 'bg-[#6D1D34] text-[#FAF6F1]'
                      : 'text-[#5C514E] hover:text-[#1F1816]'
                  }`}
                >
                  <Layers className="h-3.5 w-3.5 stroke-[1.75]" />
                  <span>3D Card Deck</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-pressed={viewMode === 'grid'}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    viewMode === 'grid'
                      ? 'bg-[#6D1D34] text-[#FAF6F1]'
                      : 'text-[#5C514E] hover:text-[#1F1816]'
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5 stroke-[1.75]" />
                  <span>Browse All ({filteredCards.length})</span>
                </button>
              </div>
            </EditorialGlassCard>
          </div>

          {/* Category Filter Pills + Quick Keyword Search */}
          <div className="mt-9 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Women's health categories"
              className="flex flex-wrap gap-2.5"
            >
              {(['All Topics', ...SITE_DATA.normalCategories] as FilterChoice[]).map((category) => {
                const isActive = selectedCategory === category;
                const count =
                  category === 'All Topics'
                    ? SITE_DATA.mythTruthCards.length
                    : SITE_DATA.mythTruthCards.filter((c) => c.category === category).length;

                return (
                  <button
                    key={category}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => handleSelectCategory(category)}
                    className={`rounded-full border px-4 py-2 text-xs font-medium backdrop-blur-md transition-colors sm:text-sm ${
                      isActive
                        ? 'border-[#6D1D34] bg-[#6D1D34] text-[#FAF6F1] shadow-soft'
                        : 'border-white/75 bg-[#FAF6F1]/70 text-[#1F1816] hover:border-[#6D1D34] hover:text-[#6D1D34]'
                    }`}
                  >
                    {category}
                    <span
                      className={`ml-1.5 text-[11px] ${
                        isActive ? 'text-[#FAF6F1]/80' : 'text-[#5C514E]'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <EditorialGlassCard
              variant="pill"
              disabledMotion={reducedMotion}
              className="relative w-full max-w-xs shrink-0"
            >
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C514E] stroke-[1.75]"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setDeckIndex(0);
                }}
                placeholder="Search cramps, PCOS, ovulation…"
                aria-label="Search Is This Normal questions"
                className="w-full rounded-full bg-transparent py-2 pl-10 pr-9 text-sm text-[#1F1816] placeholder:text-[#5C514E]/75 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setDeckIndex(0);
                  }}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#5C514E] hover:text-[#6D1D34]"
                >
                  <X className="h-3.5 w-3.5 stroke-[2]" />
                </button>
              )}
            </EditorialGlassCard>
          </div>

          {/* Interactive Explorer Stage */}
          {filteredCards.length === 0 ? (
            <EditorialGlassCard
              variant="card"
              disabledMotion={reducedMotion}
              className="mt-10 rounded-[28px] p-10 text-center"
            >
              <p className="font-serif text-2xl text-[#1F1816]">
                No guide cards matched “{searchQuery}”.
              </p>
              <p className="mt-2 text-sm text-[#5C514E]">
                Every question deserves a personalized answer. Clear the filter or prepare to
                discuss this directly with Dr. Amrita.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All Topics');
                  }}
                  className="rounded-full border border-[#DFD2C5] bg-[#FAF6F1]/80 px-5 py-2.5 text-xs font-semibold text-[#1F1816] hover:border-[#6D1D34] hover:text-[#6D1D34]"
                >
                  Reset Search
                </button>
                <button
                  type="button"
                  onClick={() => onOpenBooking()}
                  className="rounded-full bg-[#6D1D34] px-5 py-2.5 text-xs font-semibold text-[#FAF6F1] hover:bg-[#541427]"
                >
                  Ask in a 1-on-1 Consultation
                </button>
              </div>
            </EditorialGlassCard>
          ) : viewMode === 'deck' && activeCard ? (
            <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              {/* Left 3D Stacked FlipCard Stage */}
              <div className="relative pb-6 lg:col-span-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-4 bottom-3 h-16 rounded-b-[28px] border border-white/75 bg-[#FAF6F1]/55 backdrop-blur-md"
                  style={{ transform: 'rotate(-0.8deg)' }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-9 bottom-0 h-16 rounded-b-[28px] border border-white/60 bg-[#FAF6F1]/35 backdrop-blur-sm"
                  style={{ transform: 'rotate(0.9deg)' }}
                />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCard.id}
                    initial={reducedMotion ? false : { opacity: 0, x: 20, scale: 0.985 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={reducedMotion ? undefined : { opacity: 0, x: -20, scale: 0.985 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="relative"
                  >
                    {renderMythFlipCard(activeCard, true)}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right Frosted Deck Queue Sidebar */}
              <EditorialGlassCard
                as="aside"
                variant="card"
                disabledMotion={reducedMotion}
                className="flex flex-col justify-between rounded-[28px] p-6 lg:col-span-4"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#E5D8CC]/80 pb-4">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#875A18]">
                        Card Queue
                      </p>
                      <p className="mt-0.5 font-serif text-2xl font-medium text-[#1F1816]">
                        {String(safeDeckIndex + 1).padStart(2, '0')}{' '}
                        <span className="text-base text-[#5C514E]">
                          / {String(filteredCards.length).padStart(2, '0')}
                        </span>
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={goPrev}
                        aria-label="Previous question card"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DFD2C5] bg-[#FAF6F1]/80 text-[#1F1816] transition-colors hover:border-[#6D1D34] hover:text-[#6D1D34]"
                      >
                        <ArrowLeft className="h-4 w-4 stroke-[1.75]" />
                      </button>
                      <button
                        type="button"
                        onClick={goNext}
                        aria-label="Next question card"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DFD2C5] bg-[#FAF6F1]/80 text-[#1F1816] transition-colors hover:border-[#6D1D34] hover:text-[#6D1D34]"
                      >
                        <ArrowRight className="h-4 w-4 stroke-[1.75]" />
                      </button>
                    </div>
                  </div>

                  <ul className="mt-4 max-h-[270px] space-y-2 overflow-y-auto pr-1">
                    {filteredCards.map((card, idx) => {
                      const isCurrent = idx === safeDeckIndex;
                      return (
                        <li key={card.id}>
                          <button
                            type="button"
                            onClick={() => setDeckIndex(idx)}
                            className={`w-full rounded-2xl border px-3.5 py-2.5 text-left transition-colors ${
                              isCurrent
                                ? 'border-[#6D1D34]/40 bg-[#F7ECE9]/90 text-[#1F1816]'
                                : 'border-transparent bg-transparent text-[#5C514E] hover:bg-[#FAF6F1]/65 hover:text-[#1F1816]'
                            }`}
                          >
                            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#875A18]">
                              {card.category}
                            </p>
                            <p className="mt-0.5 line-clamp-2 text-xs font-medium leading-snug">
                              {card.question}
                            </p>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[#E5D8CC]/80 pt-4">
                  <p className="text-xs leading-relaxed text-[#5C514E]">
                    Have a personal question that doesn’t fit a card?
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenBooking(activeCard.focusAreaId)}
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#6D1D34] transition-colors hover:text-[#541427]"
                  >
                    <span>Prepare for a 1-on-1 consultation</span>
                    <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.8]" />
                  </button>
                </div>
              </EditorialGlassCard>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredCards.map((card) => (
                <TiltCard
                  key={card.id}
                  disabledMotion={reducedMotion}
                  className="h-full"
                >
                  {renderMythFlipCard(card, false)}
                </TiltCard>
              ))}
            </div>
          )}

          {/* Calm Frosted Educational Disclaimer */}
          <EditorialGlassCard
            variant="card"
            interactive={false}
            className="mt-10 flex items-start gap-3 rounded-2xl px-5 py-4 text-xs leading-relaxed text-[#5C514E]"
          >
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#875A18] stroke-[1.75]" />
            <p>{SITE_DATA.booking.disclaimer}</p>
          </EditorialGlassCard>
        </EditorialGlassCard>
      </div>
    </section>
  );
};
