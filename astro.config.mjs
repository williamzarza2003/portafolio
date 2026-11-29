// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://williamzarza.vercel.app',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'always' },
  integrations: [
    sitemap({
      filter: (page) => page !== 'https://williamzarza.vercel.app/',
      i18n: { defaultLocale: 'es', locales: { es: 'es-PY', en: 'en' } },
    }),
  ],
});
