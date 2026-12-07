import { test, expect } from '@playwright/test'
import { discoveryPages } from '../../shared/site/discovery'
import { canonicalUrl, normalizeOrigin } from '../../shared/site/seo'

const origin = normalizeOrigin(process.env.NUXT_PUBLIC_SITE_ORIGIN)

test('switching and product pages expose unique, localized content and metadata without JavaScript', async ({ request }) => {
  for (const language of ['ru', 'en'] as const) {
    const titles = new Set<string>()
    for (const page of discoveryPages) {
      const response = await request.get(`/${language}/${page.key}`)
      expect(response.status()).toBe(200)
      const html = await response.text()
      expect(html).toContain(page.heading[language])
      expect(html).toContain(page.description[language])
      expect(html).toContain(`hreflang="${language === 'ru' ? 'en' : 'ru'}"`)
      expect(html).toContain(`href="${canonicalUrl(origin, `/${language}/${page.key}`)}"`)
      expect(html).toContain('property="og:title"')
      expect(html).toContain(`${origin}/assets/img/og-rainclash.png`)
      expect(html).toContain('name="twitter:card" content="summary_large_image"')
      const schema = JSON.parse(/<script\b[^>]*type="application\/ld\+json"[^>]*>([^<]*)<\/script>/.exec(html)![1]!)
      expect(schema['@graph'].find((item: Record<string, string>) => item['@type'] === 'WebPage').url).toBe(canonicalUrl(origin, `/${language}/${page.key}`))
      titles.add(/<title>([^<]+)<\/title>/.exec(html)![1]!)
    }
    expect(titles.size).toBe(discoveryPages.length)
  }
})

test('the Chinese migration page is translated and canonicalized', async ({ request }) => {
  const response = await request.get('/zh-CN/migrate')
  expect(response.status()).toBe(200)
  const html = await response.text()
  expect(html).toContain('熟悉的订阅。新的客户端。')
  expect(html).toContain('需要更换订阅吗？')
  expect(html).toContain(`href="${canonicalUrl(origin, '/zh-CN/migrate')}"`)
  expect(html).toContain('hreflang="zh-CN"')
})

test('the Chinese discovery pages are translated and canonicalized', async ({ request }) => {
  for (const [path, heading, section] of [
    ['/zh-CN/mihomo', 'mihomo 为每个人。也包括你。', 'RainClash 是什么？'],
    ['/zh-CN/xray', '兼容 Xray。mihomo 的路由。', 'RainClash 使用哪个内核？'],
    ['/zh-CN/from-happ', '从 Happ 到 RainClash。', '1. 获取链接或配置'],
    ['/zh-CN/from-clash', '从 Clash Verge Rev / FlClash 到 RainClash。', '1. 获取链接或配置'],
    ['/zh-CN/from-v2rayng', '从 v2rayNG 到 RainClash。', '1. 获取链接或配置'],
    ['/zh-CN/from-v2rayn', '从 v2rayN 到 RainClash。', '1. 获取链接或配置'],
    ['/zh-CN/from-hiddify', '从 Hiddify 到 RainClash。', '1. 获取链接或配置'],
    ['/zh-CN/from-incy', '从 INCY 到 RainClash。', '1. 获取链接或配置'],
  ] as const) {
    const response = await request.get(path)
    expect(response.status()).toBe(200)
    const html = await response.text()
    expect(html).toContain(heading)
    expect(html).toContain(section)
    expect(html).toContain(`href="${canonicalUrl(origin, path)}"`)
    expect(html).toContain('hreflang="zh-CN"')
  }
})

test('migration links, language switching and page metadata work at desktop and phone widths', async ({ page }) => {
  const errors: string[] = []
  const external: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => { if (/hydration/i.test(message.text())) errors.push(message.text()) })
  page.on('request', request => { if (request.url().startsWith('https://')) external.push(request.url()) })
  await page.goto('/ru/migrate')
  await page.locator('main').getByRole('link', { name: 'Как перейти с Happ на RainClash', exact: true }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Из Happ — в RainClash.')
  await page.locator('.lang').getByRole('link', { name: 'Переключить на английский' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('From Happ to RainClash.')
  await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1)
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${origin}/en/from-happ/`)
  await page.setViewportSize({ width: 390, height: 844 })
  for (const route of ['/ru/mihomo', '/en/xray', '/ru/migrate', '/zh-CN/migrate', '/zh-CN/mihomo', '/zh-CN/xray', '/zh-CN/from-happ', '/zh-CN/from-clash', '/zh-CN/from-v2rayng', '/zh-CN/from-v2rayn', '/zh-CN/from-hiddify', '/zh-CN/from-incy', ...discoveryPages.filter(item => item.key.startsWith('from-')).map(item => `/ru/${item.key}`)]) {
    await page.goto(route)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  }
  expect(errors).toEqual([])
  expect(external).toEqual([])
})
