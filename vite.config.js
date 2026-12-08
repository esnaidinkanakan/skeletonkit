import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Demo / docs site. base './' keeps it working on GitHub Pages sub-paths.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: { outDir: 'demo-dist' },
});
