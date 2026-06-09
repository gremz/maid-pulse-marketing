import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `base` controls the public path the built assets are served from.
//   - Custom domain (e.g. https://maidpulse.com) or user/org page  -> '/'
//   - GitHub *project* page (https://<user>.github.io/<repo>/)     -> '/<repo>/'
// Override at build time with VITE_BASE, e.g. VITE_BASE=/maid-pulse-marketing/.
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
  build: {
    target: 'es2018',
    cssCodeSplit: false,
  },
});
