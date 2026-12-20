import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const target = env.VITE_BACKEND_URL || 'http://localhost:5000';

  return {
    plugins: [react()],
    server: {
      port: 3000,
      proxy: {
        '/api': {
          target,
          changeOrigin: true,
          configure: (proxy) => {
            // When the backend is down, answer with a clear JSON message instead of a raw connection error.
            proxy.on('error', (err, req, res) => {
              if (res && !res.headersSent) {
                res.writeHead(503, { 'Content-Type': 'application/json' });
                res.end(
                  JSON.stringify({
                    error: `The backend server is not running (${target}). Start it with start.bat or: cd backend, npm run dev`,
                  })
                );
              }
            });
          },
        },
      },
    },
  };
});