import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/** Dev-only: serves /api/* by running the same Vercel-style handlers locally. */
function devApi(): Plugin {
  return {
    name: 'dev-api',
    configureServer(server) {
      const env = loadEnv('development', process.cwd(), '');
      for (const [k, v] of Object.entries(env)) if (process.env[k] === undefined) process.env[k] = v;
      server.middlewares.use('/api/contact', async (req, res) => {
        const chunks: Buffer[] = [];
        req.on('data', (c) => chunks.push(c));
        req.on('end', async () => {
          let body: unknown = undefined;
          try {
            body = chunks.length ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : undefined;
          } catch {
            body = undefined;
          }
          const mod = await server.ssrLoadModule('/api/contact.ts');
          const shim = {
            status(code: number) {
              res.statusCode = code;
              return shim;
            },
            setHeader(k: string, v: string) {
              res.setHeader(k, v);
              return shim;
            },
            json(data: unknown) {
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify(data));
            },
          };
          await mod.default({ method: req.method, body, headers: req.headers, socket: req.socket }, shim);
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), devApi()],
  build: {
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
          r3f: ['@react-three/fiber', '@react-three/drei'],
        },
      },
    },
  },
});
