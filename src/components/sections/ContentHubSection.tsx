import React, { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  BadgeCheck,
  Calendar,
  Clock,
  Film,
  GripHorizontal,
  Heart,
  Instagram,
  LayoutGrid,
  Loader2,
  Play,
  RefreshCw,
  X,
} from 'lucide-react';
import { ContentSeriesItem, SeriesCategory, SITE_DATA } from '../../data/siteData';
import { useLiveInstagramReels } from '../../hooks/useLiveInstagramReels';
import { TiltCard } from '../ui/TiltCard';
import { EditorialGlassCard } from '../ui/EditorialGlassCard';

const LiquidDrag = lazy(() =>
  import('../three/LiquidDrag').then((mod) => ({ default: mod.LiquidDrag }))
);

interface ContentHubSectionProps {
  onOpenBooking: (focusId?: string) => void;
  reducedMotion: boolean;
}

type DirectoryFilter = 'Recent Videos' | SeriesCategory;

export const ContentHubSection: React.FC<ContentHubSectionProps> = ({
  onOpenBooking,
  reducedMotion,
}) => {
  const {
    recentReels,
    allSeriesItems,
    isLive,
    isLoading,
    lastSyncedLabel,
    liveFollowersText,
    livePostsText,
    refresh,
  } = useLiveInstagramReels();

  const [selectedSeries, setSelectedSeries] = useState<DirectoryFilter>('Recent Videos');
  const [seriesView, setSeriesView] = useState<'liquid' | 'grid'>('liquid');
  const [liquidActiveIdx, setLiquidActiveIdx] = useState(0);
  const [activeSeriesModal, setActiveSeriesModal] = useState<ContentSeriesItem | null>(null);
  const [modalIframeLoaded, setModalIframeLoaded] = useState(false);

  useEffect(() => {
    if (!activeSeriesModal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveSeriesModal(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeSeriesModal]);

  const filterTabs: DirectoryFilter[] = [
    'Recent Videos',
    ...SITE_DATA.seriesCategories,
  ];

  const filteredReels = useMemo(() => {
    if (selectedSeries === 'Recent Videos') return recentReels;
    if (selectedSeries === 'All Series') return allSeriesItems;
    return allSeriesItems.filter((item) => item.category === selectedSeries);
  }, [selectedSeries, recentReels, allSeriesItems]);

  const safeLiquidIdx =
    liquidActiveIdx >= filteredReels.length ? 0 : liquidActiveIdx;
  const syncedLiquidItem = filteredReels[safeLiquidIdx] ?? filteredReels[0];

  const openSeriesModal = (item: ContentSeriesItem) => {
    setModalIframeLoaded(false);
    setActiveSeriesModal(item);
  };

  return (
    <section
      id="content-hub"
      aria-labelledby="content-hub-heading"
      className="relative z-10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Heading & Verified Social Proof Glass Card */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#875A18]">
              <Film className="h-3.5 w-3.5 stroke-[1.8]" />
              <span>Live Recent Feed · Official Reels &amp; Educational Series</span>
            </div>
            <h2
              id="content-hub-heading"
              className="mt-3 font-serif text-4xl font-medium leading-[1.06] tracking-editorial text-[#1F1816] sm:text-5xl lg:text-6xl"
            >
              Inside <span className="italic text-[#6D1D34]">{SITE_DATA.profile.brandName}</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5C514E]">
              Live preview of Dr. Amrita’s most recent videos from her verified Instagram
              handle—swipe on mobile or step through on desktop to play her latest Reels
              directly here.
            </p>
          </div>

          <EditorialGlassCard
            variant="card"
            disabledMotion={reducedMotion}
            className="rounded-3xl"
          >
            <a
              href={SITE_DATA.social.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:px-6"
            >
              <div className="flex items-center gap-3.5">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#6D1D34] text-[#FAF6F1]">
                  <Instagram className="h-5 w-5 stroke-[1.6]" />
                </span>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-bold text-[#1F1816]">
                      {SITE_DATA.social.instagramHandle}
                    </span>
                    <BadgeCheck
                      aria-label="Verified Instagram account"
                      className="h-4 w-4 text-[#6D1D34] stroke-[2.1]"
                    />
                    <span className="rounded-full bg-[#F7ECE9] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#6D1D34]">
                      Verified
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#5C514E] tabular-nums">
                    <strong className="font-semibold text-[#1F1816]">
                      {liveFollowersText ?? SITE_DATA.social.metrics.followers}
                    </strong>{' '}
                    {SITE_DATA.social.metrics.followersLabel} ·{' '}
                    <strong className="font-semibold text-[#1F1816]">
                      {livePostsText ?? SITE_DATA.social.metrics.posts}
                    </strong>{' '}
                    {SITE_DATA.social.metrics.postsLabel} ·{' '}
                    <strong className="font-semibold text-[#1F1816]">
                      {SITE_DATA.social.metrics.following}
                    </strong>{' '}
                    {SITE_DATA.social.metrics.followingLabel}
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#6D1D34] sm:pl-3">
                <span>Visit Profile</span>
                <ArrowUpRight className="h-4 w-4 stroke-[1.8] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </a>
          </EditorialGlassCard>
        </div>

        {/* LIVE RECENT REELS & SIGNATURE SERIES DIRECTORY */}
        <div className="mt-10">
          <EditorialGlassCard
            variant="section"
            disabledMotion={reducedMotion}
            className="rounded-[34px] p-5 sm:p-8 lg:p-10"
          >
            <div className="flex flex-col justify-between gap-5 border-b border-[#E5D8CC]/80 pb-6 lg:flex-row lg:items-end">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/75 bg-[#FAF6F1]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6D1D34]">
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-full ${
                        isLive
                          ? 'animate-pulse bg-[#2F7A4D]'
                          : 'bg-[#C88A2E]'
                      }`}
                    />
                    {isLive
                      ? `Live Preview · Synced ${lastSyncedLabel ?? 'now'}`
                      : `Recent Reels · ${SITE_DATA.social.instagramHandle}`}
                  </span>

                  <button
                    type="button"
                    onClick={refresh}
                    disabled={isLoading}
                    aria-label="Refresh latest Instagram videos"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/75 bg-[#FAF6F1]/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5C514E] transition-colors hover:border-[#6D1D34] hover:text-[#6D1D34] disabled:opacity-60"
                  >
                    <RefreshCw
                      className={`h-3 w-3 stroke-[2] ${isLoading ? 'animate-spin' : ''}`}
                    />
                    <span>{isLoading ? 'Syncing…' : 'Refresh Live'}</span>
                  </button>
                </div>

                <h3 className="mt-3 font-serif text-3xl font-medium text-[#1F1816] sm:text-4xl">
                  Recent Videos &amp; <span className="italic text-[#6D1D34]">Series</span>
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <EditorialGlassCard
                  variant="pill"
                  disabledMotion={reducedMotion}
                  className="inline-flex p-1"
                >
                  <button
                    type="button"
                    onClick={() => setSeriesView('liquid')}
                    aria-pressed={seriesView === 'liquid'}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      seriesView === 'liquid'
                        ? 'bg-[#6D1D34] text-[#FAF6F1]'
                        : 'text-[#5C514E] hover:text-[#1F1816]'
                    }`}
                  >
                    <GripHorizontal className="h-3.5 w-3.5 stroke-[1.75]" />
                    <span>Live Preview</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSeriesView('grid')}
                    aria-pressed={seriesView === 'grid'}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      seriesView === 'grid'
                        ? 'bg-[#6D1D34] text-[#FAF6F1]'
                        : 'text-[#5C514E] hover:text-[#1F1816]'
                    }`}
                  >
                    <LayoutGrid className="h-3.5 w-3.5 stroke-[1.75]" />
                    <span>Grid ({filteredReels.length})</span>
                  </button>
                </EditorialGlassCard>
              </div>
            </div>

            {/* Category & Recent Filter Pills */}
            <div
              role="tablist"
              aria-label="Filter recent videos and Instagram series"
              className="mt-6 flex flex-wrap gap-2"
            >
              {filterTabs.map((cat) => {
                const isActive = selectedSeries === cat;
                return (
                  <button
                    key={cat}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => {
                      setSelectedSeries(cat);
                      setLiquidActiveIdx(0);
                    }}
                    className={`rounded-full border px-4 py-2 text-xs font-medium backdrop-blur-md transition-colors sm:text-sm ${
                      isActive
                        ? 'border-[#6D1D34] bg-[#6D1D34] text-[#FAF6F1]'
                        : 'border-white/75 bg-[#FAF6F1]/72 text-[#1F1816] hover:border-[#6D1D34] hover:text-[#6D1D34]'
                    }`}
                  >
                    {cat}
                    {cat === 'Recent Videos' && (
                      <span
                        className={`ml-1.5 text-[11px] ${
                          isActive ? 'text-[#F4D9B7]' : 'text-[#875A18]'
                        }`}
                      >
                        ({recentReels.length})
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {seriesView === 'liquid' && syncedLiquidItem ? (
              <div className="mt-7 space-y-6">
                {/* WebGL2 LiquidDrag Carousel with Inline Live Video Preview + Big Desktop Buttons + Phone Swipe */}
                <Suspense
                  fallback={
                    <div className="flex h-[420px] items-center justify-center rounded-[26px] border border-white/75 bg-[#FAF6F1]/55 text-sm text-[#5C514E]">
                      Loading live video preview…
                    </div>
                  }
                >
                  <LiquidDrag
                    items={filteredReels}
                    activeIndex={safeLiquidIdx}
                    onActiveChange={setLiquidActiveIdx}
                    onSelectActive={openSeriesModal}
                    maxDpr={1.25}
                    reducedMotion={reducedMotion}
                  />
                </Suspense>

                {/* Synced Live Episode Caption & Metadata Glass Bar */}
                <EditorialGlassCard
                  variant="card"
                  disabledMotion={reducedMotion}
                  className="rounded-[26px] p-5 sm:p-7"
                >
                  <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
                    <div className="max-w-2xl">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="rounded-full bg-[#6D1D34] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FAF6F1]">
                          0{safeLiquidIdx + 1} / 0{filteredReels.length} ·{' '}
                          {syncedLiquidItem.episodeTag}
                        </span>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#875A18]">
                          {syncedLiquidItem.seriesLabel}
                        </span>
                        {syncedLiquidItem.publishedLabel && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-[#E5D8CC] bg-[#F7ECE9]/80 px-2.5 py-0.5 text-[11px] font-medium text-[#5C514E]">
                            <Clock className="h-3 w-3 text-[#875A18]" />
                            {syncedLiquidItem.publishedLabel}
                          </span>
                        )}
                        {syncedLiquidItem.likesCount != null && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#5C514E] tabular-nums">
                            <Heart className="h-3 w-3 text-[#6D1D34]" />
                            {syncedLiquidItem.likesCount.toLocaleString()}
                          </span>
                        )}
                      </div>
                      <h4 className="mt-2.5 font-serif text-2xl font-medium text-[#1F1816] sm:text-3xl">
                        {syncedLiquidItem.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#5C514E]">
                        {syncedLiquidItem.editorialNote}
                      </p>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => openSeriesModal(syncedLiquidItem)}
                        className="inline-flex items-center gap-2 rounded-full bg-[#6D1D34] px-5 py-3 text-xs font-semibold text-[#FAF6F1] shadow-soft transition-colors hover:bg-[#541427]"
                      >
                        <Play className="h-3.5 w-3.5 fill-current stroke-[1.8]" />
                        <span>
                          {syncedLiquidItem.reelShortcode
                            ? 'Open Full Player'
                            : 'Read Episode Note'}
                        </span>
                      </button>

                      <a
                        href={syncedLiquidItem.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD2C5] bg-[#FAF6F1]/80 px-4 py-3 text-xs font-semibold text-[#1F1816] transition-colors hover:border-[#6D1D34] hover:text-[#6D1D34]"
                      >
                        <span>Instagram</span>
                        <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.8]" />
                      </a>
                    </div>
                  </div>
                </EditorialGlassCard>
              </div>
            ) : (
              /* Grid View showing all Recent & Series Thumbnails in Liquid-Glass Cards */
              <motion.div
                layout={!reducedMotion}
                className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
              >
                <AnimatePresence mode="popLayout">
                  {filteredReels.map((item, idx) => {
                    const staggerOffset =
                      (selectedSeries === 'All Series' ||
                        selectedSeries === 'Recent Videos') &&
                      idx % 3 === 1
                        ? 'lg:mt-7'
                        : '';

                    return (
                      <motion.div
                        key={item.id}
                        layout={!reducedMotion}
                        initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className={staggerOffset}
                      >
                        <TiltCard disabledMotion={reducedMotion} className="h-full">
                          <EditorialGlassCard
                            as="article"
                            variant="card"
                            disabledMotion={reducedMotion}
                            className="group flex h-full flex-col overflow-hidden rounded-[28px]"
                          >
                            <button
                              type="button"
                              onClick={() => openSeriesModal(item)}
                              aria-label={
                                item.reelShortcode
                                  ? `Play ${item.title} Reel`
                                  : `View details for ${item.title}`
                              }
                              className="relative block aspect-[3/4] w-full overflow-hidden border-b border-white/60 text-left"
                            >
                              {item.thumbnailStyle === 'editorial-cutout' ? (
                                <div
                                  className="relative flex h-full w-full flex-col justify-between overflow-hidden"
                                  style={{
                                    background:
                                      'radial-gradient(ellipse at 50% 25%, #A6425C 0%, #6D1D34 62%, #4C1223 100%)',
                                  }}
                                >
                                  <div className="relative z-10 px-6 pt-14 text-center">
                                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F4D9B7]">
                                      {SITE_DATA.social.instagramHandle} ×{' '}
                                      {SITE_DATA.social.managementHandle}
                                    </p>
                                    <p className="mt-2 font-serif text-3xl font-semibold leading-none tracking-tight text-[#FAF6F1]">
                                      COLLABORATIONS
                                    </p>
                                  </div>
                                  <img
                                    src={item.thumbnailUrl}
                                    alt={item.title}
                                    loading="lazy"
                                    decoding="async"
                                    className="relative z-10 mt-auto h-[68%] w-full object-contain object-bottom transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                                  />
                                </div>
                              ) : (
                                <img
                                  src={item.thumbnailUrl}
                                  alt={`${item.title} — official Instagram Reel thumbnail`}
                                  loading="lazy"
                                  decoding="async"
                                  onError={(e) => {
                                    const el = e.currentTarget;
                                    if (
                                      item.fallbackThumbnailUrl &&
                                      !el.src.endsWith(item.fallbackThumbnailUrl)
                                    ) {
                                      el.src = item.fallbackThumbnailUrl;
                                    }
                                  }}
                                  className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                                    item.thumbnailPosition ?? 'object-center'
                                  }`}
                                />
                              )}

                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#1F1816]/40 to-transparent"
                              />
                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1F1816]/75 via-[#1F1816]/25 to-transparent"
                              />

                              <div className="absolute inset-x-4 top-4 z-10 flex items-center justify-between gap-2">
                                <span className="inline-flex items-center rounded-full border border-[#FAF6F1]/40 bg-[#FAF6F1]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6D1D34] backdrop-blur-sm">
                                  {item.publishedLabel ?? item.episodeTag}
                                </span>
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF6F1]/25 bg-[#1F1816]/55 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FAF6F1] backdrop-blur-sm">
                                  {item.reelShortcode && (
                                    <span
                                      aria-hidden="true"
                                      className="h-1.5 w-1.5 rounded-full bg-[#C88A2E]"
                                    />
                                  )}
                                  {item.isLiveRecent
                                    ? 'Live Reel'
                                    : item.reelShortcode
                                      ? 'Playable Reel'
                                      : item.format}
                                </span>
                              </div>

                              <div className="absolute inset-x-4 bottom-4 z-10 flex items-end justify-between gap-3">
                                <div className="min-w-0">
                                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F4D9B7]">
                                    {item.seriesLabel}
                                  </p>
                                  <p className="mt-0.5 truncate text-xs font-medium text-[#FAF6F1]">
                                    {SITE_DATA.social.instagramHandle}
                                  </p>
                                </div>
                                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#FAF6F1]/40 bg-[#6D1D34]/95 text-[#FAF6F1] shadow-editorial transition-transform duration-300 group-hover:scale-110">
                                  <Play className="ml-0.5 h-4 w-4 fill-current stroke-[1.75]" />
                                </span>
                              </div>
                            </button>

                            <div className="flex flex-1 flex-col justify-between p-6">
                              <div>
                                <h4 className="font-serif text-2xl font-medium leading-[1.16] text-[#1F1816]">
                                  {item.title}
                                </h4>
                                <p className="mt-2.5 text-sm leading-relaxed text-[#5C514E]">
                                  {item.editorialNote}
                                </p>
                              </div>

                              <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#E6D9CE]/80 pt-4">
                                <button
                                  type="button"
                                  onClick={() => openSeriesModal(item)}
                                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                                    item.reelShortcode
                                      ? 'bg-[#6D1D34] text-[#FAF6F1] hover:bg-[#541427]'
                                      : 'text-[#1F1816] hover:text-[#6D1D34]'
                                  }`}
                                >
                                  <Play className="h-3.5 w-3.5 stroke-[1.8]" />
                                  <span>
                                    {item.reelShortcode ? 'Play Reel Here' : 'Episode Note'}
                                  </span>
                                </button>

                                <a
                                  href={item.instagramUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#6D1D34] transition-colors hover:text-[#541427]"
                                >
                                  <span>Instagram</span>
                                  <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.8]" />
                                </a>
                              </div>
                            </div>
                          </EditorialGlassCard>
                        </TiltCard>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </motion.div>
            )}
          </EditorialGlassCard>
        </div>
      </div>

      {/* Editorial Episode Preview / Full On-Site Reel Lightbox Modal */}
      <AnimatePresence>
        {activeSeriesModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
            onClick={() => setActiveSeriesModal(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1816]/60 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="reel-modal-title"
          >
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className={`max-h-[92vh] w-full overflow-y-auto rounded-[28px] ${
                activeSeriesModal.reelShortcode ? 'max-w-3xl' : 'max-w-lg'
              }`}
            >
              <EditorialGlassCard
                variant="card"
                disabledMotion={reducedMotion}
                className="overflow-hidden rounded-[28px] bg-[#FAF6F1]/92"
              >
                <div className="flex items-start justify-between gap-4 border-b border-[#E5D8CC]/80 bg-[#F7ECE9]/80 px-6 py-5">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#875A18]">
                      {activeSeriesModal.seriesLabel} ·{' '}
                      {activeSeriesModal.publishedLabel ?? activeSeriesModal.episodeTag}
                    </p>
                    <h3
                      id="reel-modal-title"
                      className="mt-1.5 font-serif text-2xl font-medium leading-tight text-[#1F1816]"
                    >
                      {activeSeriesModal.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveSeriesModal(null)}
                    aria-label="Close episode modal"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DFD2C5] bg-[#FAF6F1] text-[#1F1816] hover:border-[#6D1D34] hover:text-[#6D1D34]"
                  >
                    <X className="h-4 w-4 stroke-[1.75]" />
                  </button>
                </div>

                {activeSeriesModal.reelShortcode ? (
                  <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-12">
                    <div className="md:col-span-6">
                      <div className="relative h-[560px] w-full overflow-hidden rounded-[22px] border border-[#E2D6C9] bg-white">
                        {!modalIframeLoaded && (
                          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2.5 bg-[#FAF6F1] p-6 text-center">
                            <Loader2 className="h-6 w-6 animate-spin text-[#6D1D34]" />
                            <p className="text-xs font-medium text-[#5C514E]">
                              Loading official Instagram Reel…
                            </p>
                          </div>
                        )}
                        <iframe
                          title={activeSeriesModal.title}
                          src={`https://www.instagram.com/reel/${activeSeriesModal.reelShortcode}/embed/?cr=1&v=14&wp=540`}
                          className="h-full w-full border-0"
                          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                          allowFullScreen
                          onLoad={() => setModalIframeLoaded(true)}
                        />
                      </div>
                    </div>
                    <div className="flex flex-col justify-between space-y-5 md:col-span-6">
                      <div className="space-y-4">
                        <p className="text-sm leading-relaxed text-[#5C514E]">
                          {activeSeriesModal.editorialNote}
                        </p>
                        <EditorialGlassCard
                          variant="section"
                          interactive={false}
                          className="rounded-2xl p-4"
                        >
                          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6D1D34]">
                            Key Takeaway
                          </p>
                          <p className="mt-1 font-serif text-lg italic leading-snug text-[#1F1816]">
                            “{activeSeriesModal.keyTakeaway}”
                          </p>
                        </EditorialGlassCard>
                      </div>

                      <div className="space-y-2.5 pt-2">
                        <button
                          type="button"
                          onClick={() => {
                            const focus = activeSeriesModal.focusAreaId;
                            setActiveSeriesModal(null);
                            onOpenBooking(focus);
                          }}
                          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#6D1D34] px-5 py-3 text-xs font-semibold text-[#FAF6F1] transition-colors hover:bg-[#541427]"
                        >
                          <Calendar className="h-4 w-4 stroke-[1.75]" />
                          <span>Prepare &amp; Book 1-on-1 Consultation</span>
                        </button>

                        <a
                          href={activeSeriesModal.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex w-full items-center justify-center gap-2 rounded-full border border-[#DFD2C5] bg-[#FAF6F1] px-5 py-2.5 text-xs font-semibold text-[#1F1816] transition-colors hover:border-[#6D1D34] hover:text-[#6D1D34]"
                        >
                          <Instagram className="h-4 w-4 stroke-[1.75]" />
                          <span>Open Original Reel on Instagram</span>
                          <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.8]" />
                        </a>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4 p-6">
                    <p className="text-sm leading-relaxed text-[#5C514E]">
                      {activeSeriesModal.editorialNote}
                    </p>

                    <EditorialGlassCard
                      variant="section"
                      interactive={false}
                      className="rounded-2xl p-4"
                    >
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6D1D34]">
                        Why This Episode Resonates
                      </p>
                      <p className="mt-1 font-serif text-lg italic leading-snug text-[#1F1816]">
                        “{activeSeriesModal.keyTakeaway}”
                      </p>
                    </EditorialGlassCard>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      <span className="text-xs text-[#5C514E]">
                        Verified Creator · {SITE_DATA.social.instagramHandle}
                      </span>
                      <a
                        href={activeSeriesModal.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#6D1D34] px-5 py-2.5 text-xs font-semibold text-[#FAF6F1] transition-colors hover:bg-[#541427]"
                      >
                        <Instagram className="h-4 w-4 stroke-[1.75]" />
                        <span>Open on Instagram</span>
                        <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.8]" />
                      </a>
                    </div>
                  </div>
                )}
              </EditorialGlassCard>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
