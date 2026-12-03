import assert from 'node:assert/strict'
import { setTimeout } from 'node:timers/promises'

const origin = new URL(process.argv[2] || 'https://rainclash.pages.dev').origin
const expectedCommit = process.env.GITHUB_SHA
const indexable = process.env.NUXT_PUBLIC_SITE_INDEXABLE !== 'false'

async function get(path, accept = 'text/html') {
  const response = await fetch(`${origin}${path}`, {
    headers: { Accept: accept, 'Cache-Control': 'no-cache' },
    signal: AbortSignal.timeout(20_000),
  })
  return { response, body: await response.text() }
}

async function verify() {
  if (expectedCommit) {
    const { response, body } = await get(`/deployment.json?commit=${expectedCommit}`, 'application/json')
    assert.equal(response.status, 200, 'Deployment marker is unavailable')
    assert.equal(JSON.parse(body).commit, expectedCommit, 'Production has not converged to this commit')
  }
  for (const language of ['ru', 'en']) {
    const { response, body } = await get(`/${language}/docs`)
    assert.equal(response.status, 200)
    assert.match(body, new RegExp(`<html\\b[^>]*\\blang="${language}"`))
    assert.match(body, /<h1[ >]/)
  }
  for (const path of ['/robots.txt', '/sitemap.xml', '/llms.txt']) {
    const { response, body } = await get(path, 'text/plain')
    assert.equal(response.status, 200, `Missing crawler artifact: ${path}`)
    if (path === '/sitemap.xml' && !indexable) assert.ok(!body.includes('<loc>'), 'A noindex sitemap must be empty')
    else assert.ok(body.includes(origin), `${path} has the wrong site origin`)
  }
  const home = await get('/en/')
  const homeRobots = /<meta\b[^>]*name="robots"[^>]*content="([^"]*)"/.exec(home.body)?.[1]
  assert.ok(home.body.includes(`href="${origin}/en/"`), 'Home canonical uses the wrong origin')
  assert.ok(homeRobots?.startsWith(indexable ? 'index, follow' : 'noindex, nofollow'), 'Home indexing policy differs from the build')
  const zh = await get('/zh-CN')
  assert.equal(zh.response.status, 200)
  assert.match(zh.body, /<html\b[^>]*\blang="zh-CN"/)
  const neutral = await fetch(`${origin}/download`, { redirect: 'manual', headers: { 'Accept-Language': 'zh-CN' } })
  assert.equal(neutral.status, 302)
  assert.equal(new URL(neutral.headers.get('location'), origin).pathname, '/zh-CN/download')
  const yaml = await get('/mock/ember', 'text/yaml')
  assert.equal(yaml.response.status, 200)
  assert.equal(yaml.response.headers.get('rainclash-config'), `${origin}/mock-config/ember.yaml`)
  assert.ok(yaml.body.startsWith('# Mock subscription: ember.'))
  const html = await get('/mock/ember')
  assert.equal(html.response.status, 200)
  assert.ok(html.response.headers.get('content-type')?.includes('text/html'))
  assert.match(html.body, /<!doctype html|<html/i)
  assert.ok(html.response.headers.get('vary')?.toLowerCase().includes('accept'), 'Pages Function is missing')
  const missing = await get('/deployment-smoke-missing-page')
  assert.equal(missing.response.status, 404)
}

for (let attempt = 1; ; attempt++) {
  try {
    await verify()
    console.log(`Verified production pages, mock negotiation and 404 at ${origin}`)
    break
  } catch (error) {
    if (attempt === 12) throw error
    console.error(`Production check ${attempt}/12: ${error.message}`)
    await setTimeout(10_000)
  }
}
