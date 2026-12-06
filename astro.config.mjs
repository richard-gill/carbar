// @ts-check
import { defineConfig, envField } from 'astro/config';

import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
  site: 'https://car-bar.com',

  // Keep links from the old car-bar.com site working
  redirects: {
    '/our-beers': '/beers',
    '/houselager': '/beers/house-lager',
    '/neipa': '/beers/neipa',
    '/red-ipa': '/beers/red-ipa',
    '/pale-ale': '/beers/pale-ale',
    '/session-ipa': '/beers/session-ipa',
    '/extra-pale-ale': '/beers/extra-pale-ale',
    '/page': '/visit',
  },

  env: {
    schema: {
      // Staff login for /admin
      ADMIN_USERNAME: envField.string({ context: 'server', access: 'secret', optional: true }),
      ADMIN_PASSWORD: envField.string({ context: 'server', access: 'secret', optional: true }),
      // Random string used to sign the login cookie
      SESSION_SECRET: envField.string({ context: 'server', access: 'secret', optional: true }),
      // Upstash Redis (tap list + login rate limiting), set by the Vercel integration
      KV_REST_API_URL: envField.string({ context: 'server', access: 'secret', optional: true }),
      KV_REST_API_TOKEN: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },

  adapter: vercel(),
});
