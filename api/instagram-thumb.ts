import { isAllowedInstagramCdnUrl } from '../server/instagramFeed';

interface MinimalReq {
  url?: string;
}

interface MinimalRes {
  statusCode: number;
  setHeader: (name: string, value: string) => void;
  end: (chunk?: string | Uint8Array) => void;
}

/**
 * Same-origin image proxy strictly allowlisted to Instagram CDN hosts so live Reel
 * thumbnails render cleanly in both <img> and WebGL CanvasTexture without CORP blocks.
 */
export default async function handler(req: MinimalReq, res: MinimalRes) {
  const url = new URL(req.url || '/', 'http://localhost');
  const target = url.searchParams.get('u') || '';

  if (!isAllowedInstagramCdnUrl(target)) {
    res.statusCode = 400;
    res.end('Invalid image host');
    return;
  }

  try {
    const upstream = await fetch(target);
    if (!upstream.ok) {
      res.statusCode = upstream.status;
      res.end('Thumbnail fetch failed');
      return;
    }

    const bytes = new Uint8Array(await upstream.arrayBuffer());
    res.statusCode = 200;
    res.setHeader('Content-Type', upstream.headers.get('content-type') || 'image/jpeg');
    res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=3600');
    res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
    res.end(bytes);
  } catch {
    res.statusCode = 502;
    res.end('Proxy error');
  }
}
