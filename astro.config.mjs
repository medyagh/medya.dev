// @ts-check
import { defineConfig } from 'astro/config';

import partytown from '@astrojs/partytown';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://medya.dev',
  trailingSlash: 'always',
  redirects: {
    '/awards': {
      status: 301,
      destination: '/achievements/',
    },
  },
  integrations: [
    sitemap({
      filter: (page) => !/\/(?:awards|404(?:\.html)?)\/?$/.test(new URL(page).pathname),
    }),
    partytown({
      config: {
        forward: ['dataLayer.push'],
      },
    }),
  ],
});
