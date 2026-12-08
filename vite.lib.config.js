import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

// Publishable library bundle (ESM + CJS + a single CSS file).
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    lib: {
      entry: resolve(__dirname, 'src/lib/index.js'),
      name: 'SkeletonKit',
      formats: ['es', 'cjs'],
      fileName: (format) => (format === 'es' ? 'skeletonkit.js' : 'skeletonkit.cjs'),
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime'],
      output: { assetFileNames: 'skeletonkit.[ext]' },
    },
    cssCodeSplit: false,
  },
});
