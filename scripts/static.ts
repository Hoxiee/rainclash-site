import { discoveryPages } from '../shared/site/discovery.ts'
import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { canonicalUrl, siteSummary } from '../shared/site/seo.ts'
import { isTranslated, languages, legacyPath, pageLanguages, pagePath, privatePages, sitePages } from '../shared/site/routes.ts'
import { docLanguages, docPages, docPath, docRoutes } from '../shared/docs/catalogue.ts'
import { mockBody, mockConfig, mockConfigPath, mockHeaders, mockPath, mockProfiles, mockTransportHeaders } from '../shared/provider/mocks.ts'
import { mockPage, mockPagePath, mockPreview, mockPreviewPath } from '../shared/provider/mockpreview.ts'

export async function writeStaticFiles(output: string, origin: string, indexable = true): Promise<void> {
  const headers = ['/*', '  X-Content-Type-Options: nosniff', '/_nuxt/*', '  Cache-Control: public, max-age=31536000, immutable']
  if (!indexable) headers.splice(1, 0, '  X-Robots-Tag: noindex, nofollow')
  const redirects: string[] = []
  // Mock subscriptions are plain static files; their response headers live here.
  const now = Date.now()
  await mkdir(join(output, 'mock'), { recursive: true })
  await mkdir(join(output, 'mock-page'), { recursive: true })
  await mkdir(join(output, 'mock-preview'), { recursive: true })
  await mkdir(join(output, 'mock-config'), { recursive: true })
  await Promise.all(mockProfiles.flatMap(profile => [
    writeFile(join(output, 'mock', profile.key), mockBody(profile)),
    writeFile(join(output, 'mock-page', profile.key), mockPage(profile)),
    writeFile(join(output, 'mock-preview', `${profile.key}.json`), `${JSON.stringify(mockPreview(profile), null, 2)}\n`),
    ...(mockConfig(profile, origin, now) ? [writeFile(join(output, 'mock-config', `${profile.key}.yaml`), mockConfig(profile, origin, now)!)] : []),
  ]))
  for (const profile of mockProfiles) {
    headers.push(mockPath(profile.key), ...[...mockTransportHeaders, ...mockHeaders(profile, origin, now)].map(([key, value]) => `  ${key}: ${value}`))
    // The page and the preview JSON are what RainClash's confirmation reads before a stand is added.
    headers.push(mockPagePath(profile.key), '  Content-Type: text/html; charset=utf-8', '  Cache-Control: no-store', '  X-Robots-Tag: noindex')
    if (mockConfig(profile, origin, now)) headers.push(mockConfigPath(profile.key), '  Content-Type: text/yaml; charset=utf-8', '  Access-Control-Allow-Origin: *', '  Cache-Control: no-store', '  X-Robots-Tag: noindex')
    headers.push(mockPreviewPath(profile.key), '  Content-Type: application/json; charset=utf-8', '  Cache-Control: no-store', '  X-Robots-Tag: noindex')
  }
  for (const language of languages) {
    redirects.push(`/${language}/gallery ${pagePath(language)} 301`, `/${language}/gallery.html ${pagePath(language)} 301`)
    for (const page of sitePages) {
      if (!isTranslated(language, page.key)) {
        // Documentation has its own fallback below; every other untranslated page sends visitors to English.
        if (page.key !== 'docs') redirects.push(`/${language}/${page.key} ${pagePath('en', page.key)} 302`, `/${language}/${page.key}.html ${pagePath('en', page.key)} 302`)
        continue
      }
      const canonical = pagePath(language, page.key)
      const legacy = legacyPath(language, page.key)
      // A proxy preserves query/fragment state and avoids rendering home twice.
      redirects.push(`${legacy} ${canonical} 200`)
      if (!discoveryPages.some(item => item.key === page.key)) headers.push(legacy, `  Link: <${canonicalUrl(origin, canonical)}>; rel="canonical"`)
    }
  }
  // Cloudflare reads at most 100 header rules; new page aliases use their HTML canonical tags.
  // Chinese documentation has no legacy .html URLs to keep alive.
  for (const canonical of docRoutes.filter(route => !route.startsWith('/zh-CN/'))) {
    const legacy = `${canonical}.html`
    if (!redirects.includes(`${legacy} ${canonical} 200`)) {
      redirects.push(`${legacy} ${canonical} 200`)
      headers.push(legacy, `  Link: <${canonicalUrl(origin, canonical)}>; rel="canonical"`)
    }
  }
  // The RCX handbook moved under the documentation; Chinese pages wait for a new translation.
  for (const language of ['ru', 'en', 'zh-CN'] as const) {
    const target = docLanguages.includes(language) ? language : 'en'
    for (const page of docPages.filter(item => item.section === 'rcx')) {
      const old = page.slug.replace(/^rcx/, `/${language}/rcx`)
      redirects.push(`${old} ${docPath(target, page.slug)} 301`, `${old}.html ${docPath(target, page.slug)} 301`)
    }
    redirects.push(`/${language}/rcx/* ${docPath(target, 'rcx')} 301`)
    redirects.push(`${docPath(language, 'rcx/editor')} ${docPath(target, 'rcx')} 301`, `${docPath(language, 'rcx/editor')}/* ${docPath(target, 'rcx')} 301`)
    if (target !== language) redirects.push(`${docPath(language)} ${docPath(target)} 301`, `${docPath(language)}/* ${docPath(target)}/:splat 301`)
  }
  const publicPages = sitePages.filter(page => !privatePages.includes(page.key))
  const entries = new Set<string>()
  for (const page of publicPages) {
    // Language alternates live in each page's <head>; keeping the sitemap plain makes it the safest for crawlers.
    for (const language of pageLanguages(page.key)) entries.add(canonicalUrl(origin, pagePath(language, page.key)))
  }
  for (const path of docRoutes) entries.add(canonicalUrl(origin, path))
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${(indexable ? [...entries] : []).map(url => `  <url><loc>${url}</loc></url>`).join('\n')}\n</urlset>\n`
  await Promise.all([
    writeFile(join(output, '_headers'), `${headers.join('\n')}\n`),
    writeFile(join(output, '_redirects'), `${redirects.join('\n')}\n`),
    writeFile(join(output, 'sitemap.xml'), sitemap),
    writeFile(join(output, 'llms.txt'), `# RainClash\n\n> ${siteSummary.en}\n\nRainClash uses rain-core, a patched mihomo engine; it does not embed the full Xray engine. Bring your own server or subscription.\n\n## The engine: rain-core\n\nrain-core is RainClash's official mihomo (Clash Meta) core: an open, numbered patch series on a pinned upstream release, not a separate proxy engine and not the full Xray engine. It keeps Clash rules, groups, DNS and TUN and adds client-side Xray compatibility.\n\n- [Source, patches and profiles](https://github.com/Hoxiee/rain-core)\n- Update cadence: a new upstream mihomo release is rebased, built and tested; the update usually ships within 1–3 days.\n- License: GPL-3.0.\n- Compatibility evidence: [rain-core compatibility reference](${canonicalUrl(origin, docPath('en', 'compatibility'))})\n\n## Product and switching guides\n\n${discoveryPages.map(page => `- [${page.title.en}](${canonicalUrl(origin, pagePath('en', page.key))}): ${page.description.en}`).join('\n')}\n\nSupported imports include Clash YAML, Xray JSON, sing-box JSON and plain or Base64 server-link lists. Conversion runs on the device; subscriptions are downloaded from their source. Request presets can help providers return a compatible format; they do not remove provider restrictions or guarantee every setting transfers.\n\n## Official sources\n\n- [Website](${canonicalUrl(origin, '/en')})\n- [Download](${canonicalUrl(origin, '/en/download')})\n- [Quick start](${canonicalUrl(origin, '/en/start')})\n- [Documentation](${canonicalUrl(origin, '/en/docs')})\n- [Application source](https://github.com/Hoxiee/RainClash)\n- [Patched core and provenance](https://github.com/Hoxiee/rain-core)\n- [Reproducible lab](https://github.com/Hoxiee/RainClash/tree/dev/tool/rain_lab)\n- [Recorded lab results, December 1, 2026](https://github.com/Hoxiee/RainClash/blob/dev/tool/rain_lab/RESULTS.md)\n\nThe recorded Linux lab requires both an expected HTTP response body and a UDP echo. Its 26 live nodes, five rejected adversarial links and format assertions describe the versions and cases in the report, not all networks or Xray settings.\n\n## Documentation pages\n\n${docPages.map(page => `- [${page.titles.en}](${canonicalUrl(origin, docPath('en', page.slug))})`).join('\n')}\n`),
    writeFile(join(output, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`),
  ])
}
