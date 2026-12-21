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
    // The nav says "Contact", so people guess /contact/; the page lives at /about/.
    '/contact': {
      status: 301,
      destination: '/about/',
    },
  },
  integrations: [
    sitemap({
      filter: (page) => !/\/(?:awards|contact|404(?:\.html)?)\/?$/.test(new URL(page).pathname),
    }),
    partytown({
      config: {
        forward: ['dataLayer.push'],
      },
    }),
  ],
});
