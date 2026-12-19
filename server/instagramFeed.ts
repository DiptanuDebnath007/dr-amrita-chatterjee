export interface LiveInstagramReelPayload {
  shortcode: string;
  title: string;
  caption: string;
  seriesLabel: string;
  category: 'Decoding Gynae' | 'PCOS Saga' | 'Intimate Health' | 'Clinical & Ward' | 'Collaborations';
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

export interface LiveInstagramFeedResponse {
  live: boolean;
  handle: string;
  fetchedAt: string;
  followersCount: number | null;
  postsCount: number | null;
  reels: LiveInstagramReelPayload[];
}

const KNOWN_LOCAL_REELS = new Set([
  'DhCtvwshfRt',
  'DcGgVVVRtA3',
  'Dg17Wr4M6c6',
  'DhFoQVtpyP5',
  'Dgzc92rggcj',
]);

const KNOWN_SERIES_OVERRIDES: Record<
  string,
  {
    title: string;
    seriesLabel: string;
    category: LiveInstagramReelPayload['category'];
    episodeTag: string;
    focusAreaId: string;
  }
> = {
  DhCtvwshfRt: {
    title: 'Decoding Gynae – Episode 3: Galat Darwaza',
    seriesLabel: 'Decoding Gynae',
    category: 'Decoding Gynae',
    episodeTag: 'Episode 03',
    focusAreaId: 'fertility-awareness',
  },
  DcGgVVVRtA3: {
    title: 'PCOS Saga – Breakfast Options, Episode 1',
    seriesLabel: 'PCOS Saga',
    category: 'PCOS Saga',
    episodeTag: 'Episode 01',
    focusAreaId: 'pcos',
  },
  Dg17Wr4M6c6: {
    title: 'Educational Content: Painful Intercourse',
    seriesLabel: 'Intimate Health Education',
    category: 'Intimate Health',
    episodeTag: 'Patient Guide',
    focusAreaId: 'intimate-sexual-health',
  },
  DhFoQVtpyP5: {
    title: 'Why Are You Dry? — Intimate & Hormonal Clarity',
    seriesLabel: 'Intimate Health Education',
    category: 'Intimate Health',
    episodeTag: 'Recent Reel',
    focusAreaId: 'intimate-sexual-health',
  },
  Dgzc92rggcj: {
    title: 'Ward Stories, Highlights & MBBS, MS, DNB, FMAS',
    seriesLabel: 'Inside Clinical Life',
    category: 'Clinical & Ward',
    episodeTag: 'Clinical Journey',
    focusAreaId: 'womens-health-awareness',
  },
};

function decodeEscapedJsonString(raw: string): string {
  try {
    // Handle double-escaped JSON strings embedded inside Instagram's script payloads
    const normalized = raw
      .replace(/\\\\u([0-9a-fA-F]{4})/g, (_, hex: string) =>
        String.fromCharCode(parseInt(hex, 16))
      )
      .replace(/\\u([0-9a-fA-F]{4})/g, (_, hex: string) =>
        String.fromCharCode(parseInt(hex, 16))
      )
      .replace(/\\\\n/g, '\n')
      .replace(/\\n/g, '\n')
      .replace(/\\\\"/g, '"')
      .replace(/\\"/g, '"')
      .replace(/\\\\\//g, '/')
      .replace(/\\\//g, '/');
    return normalized.trim();
  } catch {
    return raw.trim();
  }
}

function classifyCaption(caption: string): {
  title: string;
  seriesLabel: string;
  category: LiveInstagramReelPayload['category'];
  episodeTag: string;
  focusAreaId: string;
} {
  const lower = caption.toLowerCase();
  const firstSentence =
    caption
      .split(/\n|[.!?]/)[0]
      ?.replace(/#\S+/g, '')
      .trim() || 'Recent Educational Reel';
  const cleanTitle =
    firstSentence.length > 68 ? `${firstSentence.slice(0, 65).trim()}…` : firstSentence;

  if (lower.includes('pcos') || lower.includes('pcod') || lower.includes('breakfast')) {
    return {
      title: cleanTitle,
      seriesLabel: 'PCOS Saga',
      category: 'PCOS Saga',
      episodeTag: 'Recent Reel',
      focusAreaId: 'pcos',
    };
  }
  if (lower.includes('decoding gynae') || lower.includes('galat darwaza') || lower.includes('infertility')) {
    return {
      title: cleanTitle,
      seriesLabel: 'Decoding Gynae',
      category: 'Decoding Gynae',
      episodeTag: 'Recent Reel',
      focusAreaId: 'fertility-awareness',
    };
  }
  if (
    lower.includes('intercourse') ||
    lower.includes('dryness') ||
    lower.includes('libido') ||
    lower.includes('vaginal') ||
    lower.includes('intimate')
  ) {
    return {
      title: cleanTitle,
      seriesLabel: 'Intimate Health Education',
      category: 'Intimate Health',
      episodeTag: 'Recent Reel',
      focusAreaId: 'intimate-sexual-health',
    };
  }
  if (lower.includes('collab') || lower.includes('partner')) {
    return {
      title: cleanTitle,
      seriesLabel: 'Community & Partnerships',
      category: 'Collaborations',
      episodeTag: 'Recent Reel',
      focusAreaId: 'womens-health-awareness',
    };
  }
  return {
    title: cleanTitle,
    seriesLabel: 'The Gynae Giggles',
    category: 'Clinical & Ward',
    episodeTag: 'Recent Reel',
    focusAreaId: 'reproductive-health',
  };
}

export function isAllowedInstagramCdnUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    return (
      host.endsWith('.fbcdn.net') ||
      host.endsWith('.cdninstagram.com') ||
      host === 'scontent.cdninstagram.com'
    );
  } catch {
    return false;
  }
}

export function parseOfficialInstagramEmbedHtml(
  html: string,
  handle = 'the_gynae_giggles'
): LiveInstagramFeedResponse {
  const followersMatch = html.match(/followers_count\\*":\s*(\d+)/);
  const postsMatch = html.match(/posts_count\\*":\s*(\d+)/);

  const seen = new Set<string>();
  const reels: LiveInstagramReelPayload[] = [];

  const shortcodeRegex = /shortcode\\*":\\*"([A-Za-z0-9_-]+)\\*"/g;
  let match: RegExpExecArray | null;

  while ((match = shortcodeRegex.exec(html)) !== null) {
    const shortcode = match[1];
    if (seen.has(shortcode)) continue;
    seen.add(shortcode);

    const chunk = html.slice(match.index, match.index + 6500);
    const isVideoMatch = chunk.match(/is_video\\*":\s*(true|false)/);
    if (!isVideoMatch || isVideoMatch[1] !== 'true') {
      // Strictly include only posted videos / Reels
      continue;
    }

    const displayUrlMatch = chunk.match(
      /display_url\\*":\\*"(.*?)\\*",\\*"display_resources/
    );
    const rawThumbUrl = displayUrlMatch
      ? decodeEscapedJsonString(displayUrlMatch[1])
      : '';

    const captionMatch = chunk.match(
      /edge_media_to_caption\\*":\{\\*"edges\\*":\[\{\\*"node\\*":\{\\*"text\\*":\\*"(.*?)\\*"\}\}\]/
    );
    const caption = captionMatch ? decodeEscapedJsonString(captionMatch[1]) : '';

    const likesMatch = chunk.match(/edge_liked_by\\*":\{\\*"count\\*":(\d+)/);
    const commentsMatch = chunk.match(/edge_media_to_comment\\*":\{\\*"count\\*":(\d+)/);
    const takenAtMatch = chunk.match(/taken_at_timestamp\\*":(\d+)/);

    const override = KNOWN_SERIES_OVERRIDES[shortcode];
    const classified = override ?? classifyCaption(caption);

    const thumbnailProxyUrl =
      rawThumbUrl && isAllowedInstagramCdnUrl(rawThumbUrl)
        ? `/api/instagram-thumb?u=${encodeURIComponent(rawThumbUrl)}`
        : KNOWN_LOCAL_REELS.has(shortcode)
          ? `/images/reels/${shortcode}.jpg`
          : '/images/dr-amrita-chatterjee.png';

    reels.push({
      shortcode,
      title: classified.title,
      caption:
        caption ||
        'Watch this recent educational Reel directly from Dr. Amrita Chatterjee on Instagram.',
      seriesLabel: classified.seriesLabel,
      category: classified.category,
      episodeTag: classified.episodeTag,
      thumbnailProxyUrl,
      localFallbackThumbnail: KNOWN_LOCAL_REELS.has(shortcode)
        ? `/images/reels/${shortcode}.jpg`
        : null,
      instagramUrl: `https://www.instagram.com/reel/${shortcode}/`,
      embedUrl: `https://www.instagram.com/reel/${shortcode}/embed/`,
      takenAtTimestamp: takenAtMatch ? Number(takenAtMatch[1]) : null,
      likesCount: likesMatch ? Number(likesMatch[1]) : null,
      commentsCount: commentsMatch ? Number(commentsMatch[1]) : null,
      focusAreaId: classified.focusAreaId,
    });
  }

  // Sort newest posted videos first when timestamps are available
  reels.sort((a, b) => (b.takenAtTimestamp ?? 0) - (a.takenAtTimestamp ?? 0));

  return {
    live: reels.length > 0,
    handle: `@${handle}`,
    fetchedAt: new Date().toISOString(),
    followersCount: followersMatch ? Number(followersMatch[1]) : null,
    postsCount: postsMatch ? Number(postsMatch[1]) : null,
    reels,
  };
}

let cachedFeed: { data: LiveInstagramFeedResponse; expiresAt: number } | null = null;
const CACHE_TTL_MS = 10 * 60 * 1000; // 10-minute polite cache

export async function fetchLiveInstagramFeed(
  handle = 'the_gynae_giggles',
  forceRefresh = false
): Promise<LiveInstagramFeedResponse> {
  const now = Date.now();
  if (!forceRefresh && cachedFeed && cachedFeed.expiresAt > now) {
    return cachedFeed.data;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);

  try {
    const res = await fetch(`https://www.instagram.com/${handle}/embed/`, {
      signal: controller.signal,
    });

    if (!res.ok) {
      throw new Error(`Instagram embed returned HTTP ${res.status}`);
    }

    const html = await res.text();
    const parsed = parseOfficialInstagramEmbedHtml(html, handle);
    if (parsed.reels.length > 0) {
      cachedFeed = { data: parsed, expiresAt: now + CACHE_TTL_MS };
    }
    return parsed;
  } finally {
    clearTimeout(timeout);
  }
}
