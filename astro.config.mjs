// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
  adapter: vercel(),
  site: 'https://vibecoding.work',
  // The sitemap is served live by src/pages/sitemap.xml.ts (profiles and jobs change daily)
  vite: {
    plugins: [tailwindcss()],
  },
});
