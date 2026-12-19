import type { Config } from '@netlify/functions';
import { isAllowedInstagramCdnUrl } from '../../server/instagramFeed';

export default async (req: Request) => {
  const url = new URL(req.url);
  const target = url.searchParams.get('u') || '';

  if (!isAllowedInstagramCdnUrl(target)) {
    return new Response('Invalid image host', { status: 400 });
  }

  try {
    const upstream = await fetch(target);
    if (!upstream.ok) {
      return new Response('Thumbnail fetch failed', { status: upstream.status });
    }

    const bytes = await upstream.arrayBuffer();
    return new Response(bytes, {
      status: 200,
      headers: {
        'Content-Type': upstream.headers.get('content-type') || 'image/jpeg',
        'Cache-Control': 'public, max-age=3600, s-maxage=3600',
        'Cross-Origin-Resource-Policy': 'cross-origin',
      },
    });
  } catch {
    return new Response('Proxy error', { status: 502 });
  }
};

export const config: Config = {
  path: '/api/instagram-thumb',
};
