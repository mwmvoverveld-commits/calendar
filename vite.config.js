import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': resolve(process.cwd(), 'client/src'),
      '@lib': resolve(process.cwd(), 'client/src/lib'),
      '@components': resolve(process.cwd(), 'client/src/components'),
      '@hooks': resolve(process.cwd(), 'client/src/hooks'),
      '@assets': resolve(process.cwd(), 'attached_assets'),
      '@shared': resolve(process.cwd(), 'shared'),
    },
  },
  root: 'client',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
  },
});