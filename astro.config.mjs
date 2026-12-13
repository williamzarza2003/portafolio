// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://williamzarza.pages.dev',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'always' },
  integrations: [
    sitemap({
      filter: (page) => page !== 'https://williamzarza.pages.dev/',
      i18n: { defaultLocale: 'es', locales: { es: 'es-PY', en: 'en' } },
    }),
  ],
});
