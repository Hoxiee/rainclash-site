import { isTranslated, languages, sitePages } from './shared/site/routes'
import { prerenderRoutes } from './shared/site/prerender'
import { discoveryRoutes } from './shared/site/discovery-routes'
import { normalizeOrigin } from './shared/site/seo'
import { writeStaticFiles } from './scripts/static'
import { bootScript } from './shared/site/boot'
import { documentation } from './scripts/docs/vite'
import { docLanguages } from './shared/docs/catalogue'

const siteOrigin = normalizeOrigin(process.env.NUXT_PUBLIC_SITE_ORIGIN)
const buildId = (process.env.GITHUB_SHA || 'local').slice(0, 12)
const indexing = process.env.NUXT_PUBLIC_SITE_INDEXABLE ?? 'true'
if (!['true', 'false'].includes(indexing)) throw new Error('NUXT_PUBLIC_SITE_INDEXABLE must be true or false')
const siteIndexable = indexing === 'true'
const verification = [
  { name: 'google-site-verification', content: process.env.NUXT_PUBLIC_GOOGLE_SITE_VERIFICATION || (siteOrigin === 'https://rainclash.pages.dev' ? 'IDIM6wK06j-4cmHguvqV6_J8C3CfJWjnh4hlyfS83dA' : '') },
  { name: 'msvalidate.01', content: process.env.NUXT_PUBLIC_BING_SITE_VERIFICATION },
  { name: 'yandex-verification', content: process.env.NUXT_PUBLIC_YANDEX_SITE_VERIFICATION },
].filter((entry): entry is { name: string, content: string } => Boolean(entry.content))

export default defineNuxtConfig({
  compatibilityDate: '2026-10-22',
  devtools: { enabled: false },
  ssr: true,
  vite: { plugins: [documentation()] },
  css: ['~/assets/css/site.css', '~/assets/css/shell.css', '~/assets/css/brand.css'],
  runtimeConfig: { public: { siteOrigin, siteIndexable } },
  experimental: { appManifest: false, payloadExtraction: 'client', prerenderErrorPages: true },
  nitro: {
    preset: 'static',
    prerender: { routes: prerenderRoutes, crawlLinks: false, failOnError: true },
  },
  hooks: {
    'build:manifest'(manifest) {
      for (const chunk of Object.values(manifest)) chunk.prefetch = false
    },
    'pages:extend'(pages) {
      for (const page of pages) {
        if (!page.path.startsWith('/:lang')) continue
        const key = page.path.split('/')[2] || 'index'
        const discovery = key.startsWith(':guide')
        const locales = discovery ? 'ru|en' : key === 'docs' ? docLanguages.join('|') : languages.filter(language => isTranslated(language, key)).join('|')
        page.path = page.path.replace(/^\/:lang(?:\([^)]*\))?/, `/:lang(${locales})`)
        if (discovery) {
          const pattern = discoveryRoutes.map(page => page.key).join('|')
          page.path = `/:lang(${locales})/:guide(${pattern})`
          page.alias = [`/:lang(${locales})/:guide(${pattern}).html`]
        }
        if (sitePages.some(item => item.key === key) && (page.path.split('/').length <= 3 || key === 'docs')) {
          page.alias = [`/:lang(${locales})/${key}.html`]
        }
      }
    },
    'nitro:init'(nitro) {
      nitro.hooks.hook('prerender:done', () => writeStaticFiles(nitro.options.output.publicDir, siteOrigin, siteIndexable))
    },
  },
  typescript: { strict: true },
  app: {
    buildAssetsDir: `/_nuxt/${buildId}/`,
    head: {
      title: 'RainClash',
      meta: [...verification, { name: 'theme-color', content: '#B9ACFF' }, { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' }],
      // Google paints transparent icons white and also fetches the SVG, so both links are opaque tiles.
      link: [
        { rel: 'icon', type: 'image/svg+xml', sizes: 'any', href: '/favicon-tile.svg' },
        { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/favicon-192.png' },
      ],
      script: [{ innerHTML: bootScript, tagPriority: 'critical' }],
    },
  },
})
