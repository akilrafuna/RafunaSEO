// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Until rafunaseo.com is connected the site is served from akilrafuna.github.io/RafunaSEO/;
  // the deploy workflow sets SITE_URL and BASE_PATH for that (see scripts/rebase.mjs). Locally: the real domain.
  site: process.env.SITE_URL || 'https://rafunaseo.com',
  base: process.env.BASE_PATH || '/',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // Small pages: inline all CSS so the first paint needs no extra request on mobile data.
    inlineStylesheets: 'always',
  },
  integrations: [react()],
  fonts: [
    {
      name: 'Archivo',
      cssVariable: '--font-display',
      provider: fontProviders.local(),
      options: {
        variants: [
          { src: ['./src/assets/fonts/archivo-rafuna.woff2'], weight: '400 700', style: 'normal', stretch: '100% 125%' },
        ],
      },
      fallbacks: ['Arial', 'sans-serif'],
      optimizedFallbacks: true,
      display: 'swap',
    }
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
