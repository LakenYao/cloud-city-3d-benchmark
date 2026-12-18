import { defineConfig } from 'vite';

export default defineConfig({
  base: './', // the build runs from any folder or static host
  build: { target: 'es2022', outDir: 'dist', chunkSizeWarningLimit: 1600 },
  server: { port: 5173 },
});
