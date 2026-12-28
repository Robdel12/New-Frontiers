import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'
import { headers, siteSecurity } from './scripts/site-security.js'

// https://astro.build/config
export default defineConfig({
  site: 'https://robertdelu.ca',
  integrations: [sitemap(), siteSecurity],
  build: { inlineStylesheets: 'never' },
  vite: {
    preview: { headers, cors: false, strictPort: true },
    build: { assetsInlineLimit: 0, sourcemap: false },
  },
})
