import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { indexNowKey } from '../shared/site/indexnow.ts'

const args = process.argv.slice(2)
const dryRun = args.includes('--dry-run')
const sitemapFlag = args.indexOf('--sitemap')
const sitemapPath = sitemapFlag >= 0 ? args[sitemapFlag + 1] : '.output/public/sitemap.xml'
const originArg = args.find(arg => /^https?:\/\//.test(arg))
const origin = new URL(originArg || process.env.NUXT_PUBLIC_SITE_ORIGIN || 'https://rainclash.app').origin

if (process.env.NUXT_PUBLIC_SITE_INDEXABLE === 'false') {
  console.log('This build is not indexable; skipping IndexNow.')
  process.exit(0)
}
if (!sitemapPath) {
  console.error('--sitemap needs a path')
  process.exit(2)
}

const sitemap = await readFile(resolve(sitemapPath), 'utf8')
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map(match => match[1])
  .filter(url => url.startsWith(`${origin}/`))
if (!urlList.length) {
  console.error(`No ${origin} URLs in ${sitemapPath}`)
  process.exit(1)
}

const payload = {
  host: new URL(origin).host,
  key: indexNowKey,
  keyLocation: `${origin}/${indexNowKey}.txt`,
  urlList,
}
if (dryRun) {
  console.log(JSON.stringify(payload, null, 2))
  process.exit(0)
}

const endpoint = process.env.INDEXNOW_ENDPOINT || 'https://api.indexnow.org/indexnow'
let response
try {
  response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  })
} catch (error) {
  console.error(`IndexNow request failed: ${error instanceof Error ? error.message : error}`)
  process.exit(1)
}
if (!response.ok) {
  console.error(`IndexNow rejected ${urlList.length} URLs: HTTP ${response.status} ${await response.text()}`)
  process.exit(1)
}
console.log(`IndexNow accepted ${urlList.length} URLs: HTTP ${response.status}`)
