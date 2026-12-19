import { useCallback, useEffect, useState } from 'react';
import { ContentSeriesItem, SITE_DATA } from '../data/siteData';

interface LiveReelApiItem {
  shortcode: string;
  title: string;
  caption: string;
  seriesLabel: string;
  category: ContentSeriesItem['category'];
  episodeTag: string;
  thumbnailProxyUrl: string;
  localFallbackThumbnail: string | null;
  instagramUrl: string;
  embedUrl: string;
  takenAtTimestamp: number | null;
  likesCount: number | null;
  commentsCount: number | null;
  focusAreaId: string;
}

interface LiveFeedApiResponse {
  live: boolean;
  handle: string;
  fetchedAt: string;
  followersCount: number | null;
  postsCount: number | null;
  reels: LiveReelApiItem[];
}

export interface LiveInstagramState {
  /** Recent posted Reels directly from @the_gynae_giggles (live when online, verified fallback offline) */
  recentReels: ContentSeriesItem[];
  /** Merged full series list with live recent Reels first + remaining signature series */
  allSeriesItems: ContentSeriesItem[];
  isLive: boolean;
  isLoading: boolean;
  lastSyncedLabel: string | null;
  liveFollowersText: string | null;
  livePostsText: string | null;
  refresh: () => void;
}

function formatRelativeOrDate(unixSeconds: number | null): string | undefined {
  if (!unixSeconds || !Number.isFinite(unixSeconds)) return undefined;
  const date = new Date(unixSeconds * 1000);
  const diffDays = Math.floor((Date.now() - date.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays === 0) return 'Posted today';
  if (diffDays === 1) return 'Posted yesterday';
  if (diffDays > 1 && diffDays < 30) return `${diffDays}d ago`;
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function formatCompactCount(n: number | null): string | null {
  if (n == null || !Number.isFinite(n)) return null;
  if (n >= 1000) {
    return `${(n / 1000).toFixed(1).replace(/\.0$/, '')}K`;
  }
  return String(n);
}

function getDefaultRecentReels(): ContentSeriesItem[] {
  return SITE_DATA.contentHubItems
    .filter((item) => Boolean(item.reelShortcode))
    .map((item) => ({ ...item, isLiveRecent: false }));
}

export function useLiveInstagramReels(): LiveInstagramState {
  const [recentReels, setRecentReels] = useState<ContentSeriesItem[]>(() =>
    getDefaultRecentReels()
  );
  const [allSeriesItems, setAllSeriesItems] = useState<ContentSeriesItem[]>(() => [
    ...SITE_DATA.contentHubItems,
  ]);
  const [isLive, setIsLive] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [lastSyncedLabel, setLastSyncedLabel] = useState<string | null>(null);
  const [liveFollowersText, setLiveFollowersText] = useState<string | null>(null);
  const [livePostsText, setLivePostsText] = useState<string | null>(null);

  const loadFeed = useCallback(async (forceRefresh = false) => {
    setIsLoading(true);
    try {
      const res = await fetch(
        `/api/instagram-feed${forceRefresh ? '?refresh=1' : ''}`,
        { headers: { Accept: 'application/json' } }
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as LiveFeedApiResponse;

      if (!data.live || !Array.isArray(data.reels) || data.reels.length === 0) {
        setIsLive(false);
        return;
      }

      const curatedByShortcode = new Map(
        SITE_DATA.contentHubItems
          .filter((item) => Boolean(item.reelShortcode))
          .map((item) => [item.reelShortcode!, item])
      );

      const liveItems: ContentSeriesItem[] = data.reels.map((reel, idx) => {
        const curated = curatedByShortcode.get(reel.shortcode);
        return {
          id: curated?.id ?? `live-reel-${reel.shortcode}`,
          title: curated?.title ?? reel.title,
          seriesLabel: curated?.seriesLabel ?? reel.seriesLabel,
          category: curated?.category ?? reel.category,
          episodeTag: idx === 0 ? 'Latest Reel' : curated?.episodeTag ?? reel.episodeTag,
          format: curated?.format ?? 'Educational Reel',
          editorialNote:
            reel.caption.length > 180
              ? `${reel.caption.slice(0, 177).trim()}…`
              : reel.caption || curated?.editorialNote || '',
          keyTakeaway:
            curated?.keyTakeaway ??
            'Direct educational video from Dr. Amrita Chatterjee on @the_gynae_giggles.',
          themeVariant: curated?.themeVariant ?? (idx % 2 === 0 ? 'blush' : 'ivory'),
          instagramUrl: reel.instagramUrl,
          // Live proxied thumbnail with verified local fallback if matching
          thumbnailUrl: reel.thumbnailProxyUrl,
          fallbackThumbnailUrl:
            reel.localFallbackThumbnail ?? curated?.thumbnailUrl ?? '/images/dr-amrita-chatterjee.png',
          thumbnailPosition: curated?.thumbnailPosition ?? 'object-[50%_38%]',
          thumbnailStyle: 'cover',
          reelShortcode: reel.shortcode,
          focusAreaId: curated?.focusAreaId ?? reel.focusAreaId,
          hasIndividualPermalink: true,
          isLiveRecent: true,
          publishedLabel: formatRelativeOrDate(reel.takenAtTimestamp),
          likesCount: reel.likesCount,
          commentsCount: reel.commentsCount,
        };
      });

      const liveShortcodes = new Set(liveItems.map((i) => i.reelShortcode));
      const remainingCurated = SITE_DATA.contentHubItems.filter(
        (item) => !item.reelShortcode || !liveShortcodes.has(item.reelShortcode)
      );

      setRecentReels(liveItems);
      setAllSeriesItems([...liveItems, ...remainingCurated]);
      setIsLive(true);

      const syncedDate = new Date(data.fetchedAt);
      setLastSyncedLabel(
        syncedDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      );
      setLiveFollowersText(formatCompactCount(data.followersCount));
      setLivePostsText(data.postsCount ? String(data.postsCount) : null);
    } catch {
      // Quiet, graceful fallback to verified local Reels
      setIsLive(false);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadFeed(false);
  }, [loadFeed]);

  const refresh = useCallback(() => {
    void loadFeed(true);
  }, [loadFeed]);

  return {
    recentReels,
    allSeriesItems,
    isLive,
    isLoading,
    lastSyncedLabel,
    liveFollowersText,
    livePostsText,
    refresh,
  };
}
