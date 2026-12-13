import { defineConfig, loadEnv, type Connect, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

interface NodeLikeRequest {
  method?: string;
  originalUrl?: string;
  headers: Record<string, string | string[] | undefined>;
  [Symbol.asyncIterator](): AsyncIterator<Uint8Array | string>;
}

interface NodeLikeResponse {
  statusCode: number;
  setHeader(name: string, value: string): void;
  write(chunk: Uint8Array): void;
  end(body?: string): void;
}

interface ChatModule {
  GET?: (request: Request) => Promise<Response> | Response;
  POST?: (request: Request) => Promise<Response> | Response;
}

/**
 * Dev/preview middleware that mounts `/api/chat` locally so both `vite dev`
 * and `vite preview` work without requiring `vercel dev`. Env keys are loaded
 * server-side only and are never exposed to Vite's client bundle.
 */
function askTanDevProxy(): Plugin {
  const SERVER_ENV_KEYS = [
    'ASKTAN_PROVIDER',
    'GEMINI_API_KEY',
    'GEMINI_MODEL',
    'GROQ_API_KEY',
    'GROQ_MODEL',
    'OPENROUTER_API_KEY',
    'OPENROUTER_MODEL',
  ];

  function hydrateServerEnv(mode: string, root: string) {
    const env = loadEnv(mode, root, '');
    const proc = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process;
    if (proc?.env) {
      for (const key of SERVER_ENV_KEYS) {
        if (!proc.env[key] && env[key]) {
          proc.env[key] = env[key];
        }
      }
    }
  }

  function createApiMiddleware(
    loadChatModule: () => Promise<ChatModule>,
  ): Connect.NextHandleFunction {
    return async (rawReq, rawRes, next) => {
      try {
        const req = rawReq as unknown as NodeLikeRequest;
        const res = rawRes as unknown as NodeLikeResponse;
        const method = (req.method || 'GET').toUpperCase();
        const mod = await loadChatModule();

        const chunks: Uint8Array[] = [];
        if (method !== 'GET' && method !== 'HEAD') {
          for await (const chunk of req) {
            chunks.push(
              typeof chunk === 'string'
                ? new TextEncoder().encode(chunk)
                : (chunk as Uint8Array),
            );
          }
        }

        let totalBytes = 0;
        for (const c of chunks) totalBytes += c.byteLength;
        const bodyBytes = new Uint8Array(totalBytes);
        let offset = 0;
        for (const c of chunks) {
          bodyBytes.set(c, offset);
          offset += c.byteLength;
        }

        const headers = new Headers();
        for (const [k, v] of Object.entries(req.headers)) {
          if (typeof v === 'string') headers.set(k, v);
          else if (Array.isArray(v)) headers.set(k, v.join(', '));
        }

        const url = `http://${req.headers.host || 'localhost'}${req.originalUrl || '/api/chat'}`;
        const webReq = new Request(url, {
          method,
          headers,
          body: method === 'GET' || method === 'HEAD' ? undefined : bodyBytes,
        });

        const handler = method === 'POST' ? mod.POST : method === 'GET' ? mod.GET : undefined;
        if (!handler) {
          res.statusCode = 405;
          res.setHeader('Allow', 'POST');
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Method not allowed. Use POST.' }));
          return;
        }

        const webRes = await handler(webReq);
        res.statusCode = webRes.status;
        webRes.headers.forEach((value, key) => {
          res.setHeader(key, value);
        });

        if (!webRes.body) {
          res.end();
          return;
        }

        const reader = webRes.body.getReader();
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          res.write(value);
        }
        res.end();
      } catch (err) {
        next(err);
      }
    };
  }

  return {
    name: 'asktan-dev-api-proxy',
    configureServer(server) {
      hydrateServerEnv(server.config.mode, server.config.root);
      server.middlewares.use(
        '/api/chat',
        createApiMiddleware(
          () => server.ssrLoadModule('/api/chat.ts') as Promise<ChatModule>,
        ),
      );
    },
    configurePreviewServer(server) {
      hydrateServerEnv(server.config.mode, server.config.root);
      server.middlewares.use(
        '/api/chat',
        createApiMiddleware(() => import('./api/chat') as Promise<ChatModule>),
      );
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), askTanDevProxy()],
});
