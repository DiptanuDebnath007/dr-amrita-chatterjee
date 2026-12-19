import { fetchLiveInstagramFeed } from '../server/instagramFeed';

interface MinimalReq {
  url?: string;
}

interface MinimalRes {
  statusCode: number;
  setHeader: (name: string, value: string) => void;
  end: (chunk?: string | Uint8Array) => void;
}

/**
 * Standard serverless endpoint (Vercel / Node) for live recent @the_gynae_giggles videos.
 */
export default async function handler(req: MinimalReq, res: MinimalRes) {
  const url = new URL(req.url || '/', 'http://localhost');
  const forceRefresh = url.searchParams.get('refresh') === '1';

  try {
    const feed = await fetchLiveInstagramFeed('the_gynae_giggles', forceRefresh);
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=600, stale-while-revalidate=1800');
    res.end(JSON.stringify(feed));
  } catch (err) {
    res.statusCode = 502;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(
      JSON.stringify({
        live: false,
        handle: '@the_gynae_giggles',
        fetchedAt: new Date().toISOString(),
        followersCount: null,
        postsCount: null,
        reels: [],
        error: err instanceof Error ? err.message : 'Unable to reach Instagram embed',
      })
    );
  }
}
