import type { Config } from '@netlify/functions';
import { fetchLiveInstagramFeed } from '../../server/instagramFeed';

export default async (req: Request) => {
  const url = new URL(req.url);
  const forceRefresh = url.searchParams.get('refresh') === '1';

  try {
    const feed = await fetchLiveInstagramFeed('the_gynae_giggles', forceRefresh);
    return new Response(JSON.stringify(feed), {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, s-maxage=600, stale-while-revalidate=1800',
      },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({
        live: false,
        handle: '@the_gynae_giggles',
        fetchedAt: new Date().toISOString(),
        followersCount: null,
        postsCount: null,
        reels: [],
        error: err instanceof Error ? err.message : 'Unable to reach Instagram embed',
      }),
      {
        status: 502,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
        },
      }
    );
  }
};

export const config: Config = {
  path: '/api/instagram-feed',
};
