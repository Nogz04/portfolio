import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Site em https://nogz04.github.io/portfolio/ (repositório Nogz04/portfolio).
// Com domínio próprio: troque "site" pelo domínio e apague a linha "base".
const base = '/portfolio';

export default defineConfig({
  site: 'https://nogz04.github.io',
  base,
  trailingSlash: 'always',
  integrations: [react(), mdx(), sitemap()],
  vite: { plugins: [tailwindcss()] },
  markdown: {
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark-dimmed' }, defaultColor: false, wrap: true },
  },
});
