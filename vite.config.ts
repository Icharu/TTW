/// <reference types="vitest/config" />
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import geoHandler from './api/geo.js'

/**
 * Serves /api/geo during `npm run dev` with the same handler Vercel runs in production.
 * Vercel sets the `x-vercel-ip-country` header at its edge; locally you can fake it:
 *   GEO_COUNTRY=BR npm run dev   → Portuguese
 *   GEO_COUNTRY=CN npm run dev   → Simplified Chinese
 */
function devGeo(): Plugin {
  return {
    name: 'ttw-dev-geo',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/api/geo', (req, res) => {
        const fake = process.env.GEO_COUNTRY
        if (fake) req.headers['x-vercel-ip-country'] = fake
        geoHandler(req, res)
      })
    },
  }
}

/**
 * Social cards need an absolute image URL. On Vercel, the production domain is exposed at build
 * time as VERCEL_PROJECT_PRODUCTION_URL; SITE_URL overrides it. Without either, the path stays relative.
 */
function siteUrl(): Plugin {
  const host = process.env.SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '')
  const origin = host.replace(/\/+$/, '')
  return {
    name: 'ttw-site-url',
    transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', origin),
  }
}

export default defineConfig({
  plugins: [react(), devGeo(), siteUrl()],
  build: {
    // Keep fonts as files: the CSP in vercel.json allows fonts from 'self' only, not data: URIs.
    assetsInlineLimit: (filePath) => (/\.(woff2?|ttf|otf)$/.test(filePath) ? false : undefined),
  },
  test: {
    include: ['src/**/*.test.ts', 'api/**/*.test.ts'],
  },
})
