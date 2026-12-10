import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: { emptyOutDir: true },
  server: {
    // `npm run dev` forwards the contact form to `php -S 127.0.0.1:8081 -t public`.
    proxy: { '/api': 'http://127.0.0.1:8081' },
  },
});
