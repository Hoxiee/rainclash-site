import assert from 'node:assert/strict'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { writeStaticFiles } from '../scripts/static.ts'
import { canonicalUrl, normalizeOrigin, robotsDirective } from '../shared/site/seo.ts'

const origin = 'https://rainclash.example'

test('a replacement domain reaches every crawler artifact and legacy canonical', async t => {
  const output = await mkdtemp(join(tmpdir(), 'rainclash-seo-'))
  t.after(() => rm(output, { recursive: true, force: true }))
  await writeStaticFiles(output, origin)
  const read = file => readFile(join(output, file), 'utf8')
  const sitemap = await read('sitemap.xml')
  for (const match of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) assert.equal(new URL(match[1]).origin, origin)
  for (const language of ['ru', 'en', 'zh-CN']) assert.ok(sitemap.includes(origin + '/' + language + '/'))
  assert.ok(!/\/(mock-subs|motion)\/?<\/loc>/.test(sitemap))
  assert.ok((await read('robots.txt')).includes('Sitemap: ' + origin + '/sitemap.xml'))
  assert.ok((await read('llms.txt')).includes('[Website](' + origin + '/en/)'))
  assert.ok((await read('llms.txt')).includes('tool/rain_lab/RESULTS.md'))
  const headers = await read('_headers')
  assert.ok(headers.includes('Link: <' + origin + '/en/>; rel="canonical"'))
  for (const artifact of [sitemap, await read('robots.txt'), await read('llms.txt'), headers]) assert.ok(!artifact.includes('rainclash.app'))
})

test('prelaunch builds remain crawlable for noindex and advertise no sitemap URLs', async t => {
  const output = await mkdtemp(join(tmpdir(), 'rainclash-noindex-'))
  t.after(() => rm(output, { recursive: true, force: true }))
  await writeStaticFiles(output, origin, false)
  assert.ok(!(await readFile(join(output, 'sitemap.xml'), 'utf8')).includes('<loc>'))
  assert.match(await readFile(join(output, '_headers'), 'utf8'), /X-Robots-Tag: noindex, nofollow/)
  assert.match(await readFile(join(output, 'robots.txt'), 'utf8'), /Allow: \/$/m)
  assert.equal(robotsDirective(false), 'noindex, nofollow')
  assert.equal(robotsDirective(true, true), 'noindex, nofollow')
  assert.match(robotsDirective(true), /^index, follow/)
})

test('canonical origins reject accidental paths, credentials and non-web schemes', () => {
  assert.equal(normalizeOrigin(origin + '/'), origin)
  assert.equal(canonicalUrl(origin, '/en/docs'), origin + '/en/docs/')
  for (const value of [origin + '/docs', origin + '?x=1', origin + '#test', 'https://user:pass@rainclash.example', 'ftp://rainclash.example']) {
    assert.throws(() => normalizeOrigin(value))
  }
})

test('discovery pages enter the sitemap and AI source index without exceeding host header limits', async t => {
  const { discoveryPages } = await import('../shared/site/discovery.ts')
  const { prerenderRoutes, pageLanguages, pagePath } = await import('../shared/site/routes.ts')
  const { neutralRedirect } = await import('../shared/site/negotiate.ts')
  const output = await mkdtemp(join(tmpdir(), 'rainclash-discovery-'))
  t.after(() => rm(output, { recursive: true, force: true }))
  await writeStaticFiles(output, origin)
  const sitemap = await readFile(join(output, 'sitemap.xml'), 'utf8')
  const llms = await readFile(join(output, 'llms.txt'), 'utf8')
  const headers = await readFile(join(output, '_headers'), 'utf8')
  assert.ok(headers.split('\n').filter(line => line.startsWith('/')).length <= 100)
  for (const page of discoveryPages) {
    const languages = ['migrate', 'from-v2rayng', 'from-v2rayn', 'from-hiddify', 'from-incy', 'from-happ', 'from-clash'].includes(page.key) ? ['ru', 'en', 'zh-CN'] : ['ru', 'en']
    assert.deepEqual(pageLanguages(page.key), languages)
    for (const language of languages) {
      const path = pagePath(language, page.key)
      assert.ok(prerenderRoutes.includes(path))
      assert.ok(sitemap.includes(`<loc>${canonicalUrl(origin, path)}</loc>`))
    }
    assert.ok(llms.includes(canonicalUrl(origin, pagePath('en', page.key))))
    assert.equal(neutralRedirect(new Request(`${origin}/${page.key}`, { headers: { 'Accept-Language': 'ru' } })).headers.get('Location'), `/ru/${page.key}`)
  }
})

test('structured data connects the current page to the application and uses the configured origin', async () => {
  const { pageStructuredData } = await import('../shared/site/schema.ts')
  const data = pageStructuredData(origin, 'ru', 'from-happ', 'Из Happ — в RainClash', 'Перенос подписки')
  const graph = data['@graph']
  const webpage = graph.find(item => item['@type'] === 'WebPage')
  assert.equal(webpage.url, `${origin}/ru/from-happ/`)
  assert.equal(webpage.inLanguage, 'ru')
  assert.equal(webpage.about['@id'], `${origin}/#app`)
  const { applicationStructuredData } = await import('../shared/site/application.ts')
  const app = applicationStructuredData(origin, 'ru')
  assert.equal(app.name, 'RainClash')
  assert.equal(app.offers.price, '0')
  assert.ok(app.featureList.includes('Built-in subscription conversion'))
  const breadcrumbs = graph.find(item => item['@type'] === 'BreadcrumbList')
  assert.equal(breadcrumbs.itemListElement[1].item, webpage.url)
  assert.ok(!JSON.stringify(data).includes('rainclash.app'))
})
