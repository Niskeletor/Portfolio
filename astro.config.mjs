// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';

const EXCLUDED = [
  /\/blog(\/.*)?$/,
  /\/es\/blog(\/.*)?$/,
  /\/impressum\/?$/,
  /\/es\/impressum\/?$/,
  /\/legal\/?$/,
  /\/es\/legal\/?$/,
];

// https://astro.build/config
export default defineConfig({
  site: 'https://nistall.dev',
  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !EXCLUDED.some((re) => re.test(new URL(page).pathname)),
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          es: 'es',
        },
      },
    }),
    react(),
  ],
});
