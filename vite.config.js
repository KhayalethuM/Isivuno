import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  root: 'client',
  plugins: [react()],
  // In development, send /api requests on to the Express server.
  server: { proxy: { '/api': 'http://localhost:3000' } },
  build: { outDir: '../dist', emptyOutDir: true },
});