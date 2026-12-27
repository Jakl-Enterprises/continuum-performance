import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Served from the domain root (Firebase Hosting), so asset paths are absolute and
// work from nested pages like /testimonials/.
// Five pages, built separately so each loads only its own code: the public
// site (index.html), the team hub (admin/), the client onboarding form (start/)
// the membership checkout page (pay/) and
// the client stories page (testimonials/).
export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 800, // the hub (only loaded at /admin) bundles the full Firebase SDK
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        admin: resolve(__dirname, 'admin/index.html'),
        start: resolve(__dirname, 'start/index.html'),
        pay: resolve(__dirname, 'pay/index.html'),
        testimonials: resolve(__dirname, 'testimonials/index.html'),
      },
    },
  },
});
