import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  // Se publica en GitHub Pages bajo https://sokrakids.github.io/sokrakids-landing/
  base: '/sokrakids-landing/',
  plugins: [react()],
  server: {
    port: 3000,
    open: false,
  },
});
