import assert from 'node:assert/strict'
import { readFile, stat } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { gzipSync } from 'node:zlib'
import { normalizeOrigin, ogImagePath } from '../shared/site/seo.ts'
import { indexNowKey } from '../shared/site/indexnow.ts'
import { prerenderRoutes } from '../shared/site/prerender.ts'

const output = resolve('.output/public')
const origin = normalizeOrigin(process.env.NUXT_PUBLIC_SITE_ORIGIN)
const indexable = process.env.NUXT_PUBLIC_SITE_INDEXABLE !== 'false'
const routes = prerenderRoutes
const manifests = ['.nuxt/dist/server/client.manifest.mjs', 'node_modules/.cache/nuxt/.nuxt/dist/server/client.manifest.mjs']
const manifestPath = await Promise.any(manifests.map(async path => { await stat(path); return path }))
const { default: manifest } = await import(pathToFileURL(resolve(manifestPath)).href)
const byFile = new Map(Object.entries(manifest).map(([key, chunk]) => [chunk.file, key]))
let largest = 0
let assetPrefix = ''

for (const route of routes) {
  const file = route === '/' ? 'index.html' : `${route.slice(1)}/index.html`
  const html = await readFile(resolve(output, file), 'utf8')
  assert.match(html, /<h1[ >]/, `${route} lacks prerendered content`)
  const canonicalTags = [...html.matchAll(/<link\b[^>]*rel="canonical"[^>]*>/g)]
  assert.equal(canonicalTags.length, 1, `${route} needs one canonical link`)
  const canonical = /href="([^"]+)"/.exec(canonicalTags[0][0])?.[1]
  assert.ok(canonical?.startsWith(origin + '/'), `${route} has the wrong canonical origin`)
  assert.ok(canonical.endsWith('/'), `${route} canonical lacks a trailing slash`)
  const robots = /<meta\b[^>]*name="robots"[^>]*content="([^"]*)"/.exec(html)?.[1]
  const privateRoute = /\/(mock-subs|motion)(?:\/|$)/.test(route)
  assert.ok(robots?.includes(!indexable || privateRoute ? 'noindex' : 'index, follow'), `${route} has incorrect indexing directives`)
  assert.match(html, /<meta\b[^>]*name="description"[^>]*content="[^"]+"/, `${route} lacks a description`)
  assert.match(html, /<link\b[^>]*rel="icon"[^>]*type="image\/svg\+xml"[^>]*href="\/favicon-tile\.svg"/, `${route} lacks the tiled svg favicon`)
  assert.match(html, /<link\b[^>]*rel="icon"[^>]*type="image\/png"[^>]*href="\/favicon-192\.png"/, `${route} lacks a crawler-readable favicon`)
  for (const tag of html.matchAll(/<link\b[^>]*rel="alternate"[^>]*>/g)) {
    const href = /href="([^"]+)"/.exec(tag[0])?.[1]
    assert.ok(href?.startsWith(origin + '/'), `${route} has an alternate on another origin`)
  }
  const files = new Set()
  function follow(key) {
    const chunk = manifest[key]
    if (!chunk || files.has(chunk.file)) return
    files.add(chunk.file)
    for (const dependency of chunk.imports || []) follow(dependency)
  }
  for (const tag of html.matchAll(/<(?:script|link)\b[^>]*>/g)) {
    const match = /(?:src|href)="\/?_nuxt\/([^"?#]+\.js)"/.exec(tag[0])
    if (match) {
      const slash = match[1].lastIndexOf('/')
      if (slash !== -1 && !assetPrefix) assetPrefix = match[1].slice(0, slash + 1)
      follow(byFile.get(match[1]) ?? byFile.get(match[1].slice(assetPrefix.length)))
    }
    assert.ok(!tag[0].includes('rel="prefetch"'), `${route} has eager prefetching`)
  }
  assert.ok(files.size, `${route} has no initial JavaScript`)
  let bytes = 0
  for (const file of files) bytes += gzipSync(await readFile(resolve(output, '_nuxt', assetPrefix + file))).length
  assert.ok(bytes <= 120 * 1024, `${route} exceeds its 120 KiB initial JavaScript budget`)
  largest = Math.max(largest, bytes)
}
for (const file of ['_headers', '_redirects', 'robots.txt', 'sitemap.xml', 'llms.txt', '404.html', 'favicon-tile.svg', 'favicon-192.png', 'favicon.ico']) {
  assert.ok((await stat(resolve(output, file))).size, `Missing static host artifact: ${file}`)
}
const sitemap = await readFile(resolve(output, 'sitemap.xml'), 'utf8')
assert.ok(!/\/(mock-subs|motion)\/?<\/loc>/.test(sitemap), 'Private sections must not enter the sitemap')
assert.ok((await stat(resolve(output, ogImagePath.slice(1)))).size, 'The social preview image is missing')
const routesFile = JSON.parse(await readFile(resolve(output, '_routes.json'), 'utf8'))
const covered = route => routesFile.include.some(pattern => pattern === '/*' ? route.startsWith('/') : pattern === route || (pattern.endsWith('/*') && route.startsWith(pattern.slice(0, -1))))
for (const route of ['/', '/download', '/docs/*', '/mock/*']) assert.ok(covered(route), `Pages Functions must run for ${route}`)
if (indexable) assert.match(sitemap, /<loc>https:\/\/[^<]+\/zh-CN\/<\/loc>/, 'Sitemap lacks the Chinese home page')
else assert.ok(!sitemap.includes('<loc>'), 'A noindex build must not advertise URLs')
for (const match of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) assert.ok(match[1].startsWith(origin + '/'), 'Sitemap uses another origin')
const robots = await readFile(resolve(output, 'robots.txt'), 'utf8')
assert.ok(robots.includes(`Sitemap: ${origin}/sitemap.xml`), 'robots.txt uses another sitemap origin')
assert.equal((await readFile(resolve(output, `${indexNowKey}.txt`), 'utf8')).trim(), indexNowKey, 'IndexNow key file is missing or wrong')
const llms = await readFile(resolve(output, 'llms.txt'), 'utf8')
assert.ok(llms.includes(`[Website](${origin}/en/)`), 'llms.txt uses another origin')
assert.ok(llms.includes('tool/rain_lab/RESULTS.md'), 'llms.txt lacks lab evidence')
if (!indexable) assert.match(await readFile(resolve(output, '_headers'), 'utf8'), /X-Robots-Tag: noindex, nofollow/)

await assert.rejects(stat(resolve(output, '_worker.js')), 'Static build must not require a Worker')
console.log(`Verified ${routes.length} prerendered routes and Pages artifacts; largest initial JS: ${(largest / 1024).toFixed(2)} KiB gzip.`)
