// @ts-check
import { defineConfig } from 'astro/config';

import partytown from '@astrojs/partytown';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://medya.dev',
  redirects: {
    '/awards': {
      status: 301,
      destination: '/achievements/',
    },
  },
  integrations: [
    sitemap({
      filter: (page) => !/\/awards\/?$/.test(new URL(page).pathname),
    }),
    partytown({
      config: {
        forward: ['dataLayer.push'],
      },
    }),
  ],
});
