import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import type { IncomingMessage, ServerResponse } from 'node:http';

function attachLocalApiMiddleware(middlewares: {
  use: (
    handler: (req: IncomingMessage, res: ServerResponse, next: () => void) => void | Promise<void>
  ) => void;
}) {
  middlewares.use(async (req, res, next) => {
    const path = req.url?.split('?')[0];
    if (path !== '/api/markets' && path !== '/api/notifications') {
      return next();
    }
    try {
      const mod =
        path === '/api/markets'
          ? await import('./api/markets.js')
          : await import('./api/notifications.js');
      const response = await mod.GET();
      res.statusCode = response.status;
      response.headers.forEach((value, key) => {
        res.setHeader(key, value);
      });
      res.end(await response.text());
    } catch (err) {
      res.statusCode = 500;
      res.setHeader('Content-Type', 'application/json');
      res.end(
        JSON.stringify({
          error: err instanceof Error ? err.message : 'Local API handler error',
        })
      );
    }
  });
}

function localApiPlugin(): Plugin {
  return {
    name: 'local-api-routes',
    configureServer(server) {
      attachLocalApiMiddleware(server.middlewares);
    },
    configurePreviewServer(server) {
      attachLocalApiMiddleware(server.middlewares);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localApiPlugin()],
});
