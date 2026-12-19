import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import {
  fetchLiveInstagramFeed,
  isAllowedInstagramCdnUrl,
} from './server/instagramFeed';

interface MinimalReq {
  url?: string;
}

interface MinimalRes {
  statusCode: number;
  setHeader: (name: string, value: string) => void;
  end: (chunk?: string | Uint8Array) => void;
}

function liveInstagramFeedPlugin(): Plugin {
  const attachMiddleware = (middlewares: {
    use: (
      path: string,
      fn: (req: MinimalReq, res: MinimalRes, next: () => void) => void
    ) => void;
  }) => {
    middlewares.use('/api/instagram-feed', async (req, res) => {
      const parsedUrl = new URL(req.url || '/', 'http://localhost');
      const force = parsedUrl.searchParams.get('refresh') === '1';
      try {
        const feed = await fetchLiveInstagramFeed('the_gynae_giggles', force);
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.setHeader('Cache-Control', 'public, max-age=300');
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
            error: err instanceof Error ? err.message : 'Feed unavailable',
          })
        );
      }
    });

    middlewares.use('/api/instagram-thumb', async (req, res) => {
      const parsedUrl = new URL(req.url || '/', 'http://localhost');
      const target = parsedUrl.searchParams.get('u') || '';
      if (!isAllowedInstagramCdnUrl(target)) {
        res.statusCode = 400;
        res.end('Invalid host');
        return;
      }

      try {
        const upstream = await fetch(target);
        if (!upstream.ok) {
          res.statusCode = upstream.status;
          res.end('Upstream thumbnail error');
          return;
        }
        const bytes = new Uint8Array(await upstream.arrayBuffer());
        res.statusCode = 200;
        res.setHeader(
          'Content-Type',
          upstream.headers.get('content-type') || 'image/jpeg'
        );
        res.setHeader('Cache-Control', 'public, max-age=3600');
        res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
        res.end(bytes);
      } catch {
        res.statusCode = 502;
        res.end('Thumbnail proxy error');
      }
    });
  };

  return {
    name: 'live-instagram-feed',
    configureServer(server) {
      attachMiddleware(
        server.middlewares as unknown as Parameters<typeof attachMiddleware>[0]
      );
    },
    configurePreviewServer(server) {
      attachMiddleware(
        server.middlewares as unknown as Parameters<typeof attachMiddleware>[0]
      );
    },
  };
}

export default defineConfig({
  plugins: [react(), liveInstagramFeedPlugin()],
  build: {
    target: 'es2020',
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three', '@react-three/fiber'],
          motion: ['framer-motion', 'gsap', 'lenis'],
        },
      },
    },
  },
});
