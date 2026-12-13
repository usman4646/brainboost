import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Set SITE_URL in Cloudflare Pages (Settings > Environment variables) to your real domain.
const site = process.env.SITE_URL || 'https://brainboost.example.com';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  integrations: [react(), sitemap()],
  vite: { plugins: [tailwindcss()] },
});
