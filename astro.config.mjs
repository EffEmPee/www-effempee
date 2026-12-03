import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';
import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';
import sitemap from '@astrojs/sitemap';
import keystatic from '@keystatic/astro';

const isDev = process.argv.includes('dev');
// Lê .env, .env.local e .env.[mode], além das variáveis injetadas pela Vercel.
const env = loadEnv(isDev ? 'development' : 'production', process.cwd(), '');

export default defineConfig({
  site: env.SITE_URL || 'http://localhost:4321',
  output: 'static',
  i18n: {
    locales: ['pt-br', 'en'],
    defaultLocale: 'pt-br',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [...(isDev ? [react(), keystatic()] : []), markdoc(), sitemap()],
});
