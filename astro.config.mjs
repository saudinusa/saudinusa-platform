// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://saudinusa.com',
  output: 'server',
  // Situs belum memakai Astro sessions; tanpa ini adapter menambah binding KV SESSION
  // yang tidak bisa dibuat otomatis oleh build pratinjau PR (wrangler versions upload).
  session: false,
  adapter: cloudflare({ imageService: 'compile' }),
  integrations: [react()],
  i18n: {
    locales: ['id', 'ar', 'en'],
    defaultLocale: 'id',
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: true },
  },
});
