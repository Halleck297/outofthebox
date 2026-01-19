import { defineConfig } from 'astro/config';
import sanity from '@sanity/astro';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://outofthebox.tours',
  output: 'static',

  integrations: [
    sanity({
      projectId: import.meta.env.SANITY_PROJECT_ID || 'your-project-id',
      dataset: import.meta.env.SANITY_DATASET || 'production',
      apiVersion: '2025-01-19',
      useCdn: false,
    }),
    sitemap({
      filter: (page) => !page.includes('/studio'),
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },

  image: {
    domains: ['cdn.sanity.io'],
  },

  build: {
    inlineStylesheets: 'auto',
  },

  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },
});
