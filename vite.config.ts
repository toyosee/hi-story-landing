import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

/** Plain HTML pages. scripts/prerender.mjs fills each one with its finished markup. */
export default defineConfig(({ isSsrBuild }) => ({
  appType: 'mpa',
  plugins: [react()],
  build: {
    target: 'es2022',
    // Images stay as files: the Content-Security-Policy and caching are simpler that way.
    assetsInlineLimit: 0,
    copyPublicDir: !isSsrBuild,
    manifest: !isSsrBuild,
    rolldownOptions: isSsrBuild
      ? undefined
      : { input: ['index.html', 'coming-soon.html', 'privacy.html', 'thank-you.html', '404.html'] },
  },
}));
