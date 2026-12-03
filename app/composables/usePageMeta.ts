import { pageLanguages, pagePath, privatePages, sitePages, type Language, type PageKey } from '~~/shared/site/routes'
import { canonicalUrl, ogImagePath, robotsDirective, siteSummary } from '~~/shared/site/seo'
import { portedPages } from '~~/shared/site/content'

function structuredData(origin: string, language: Language, description: string) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite', '@id': `${origin}/#website`, url: origin, name: 'RainClash', inLanguage: ['ru', 'en', 'zh-CN'],
      },
      {
        '@type': 'SoftwareApplication', '@id': `${origin}/#app`, name: 'RainClash', description, inLanguage: language,
        applicationCategory: 'UtilitiesApplication', operatingSystem: 'Windows, macOS, Linux, Android',
        url: canonicalUrl(origin, `/${language}`), downloadUrl: canonicalUrl(origin, `/${language}/download`),
        image: `${origin}${ogImagePath}`, license: 'https://www.gnu.org/licenses/gpl-3.0.html',
        codeRepository: 'https://github.com/Hoxiee/RainClash', sameAs: ['https://github.com/Hoxiee/RainClash'],
        featureList: ['VLESS REALITY', 'XHTTP', 'Xray JSON import', 'sing-box JSON import', 'Rule routing', 'Provider integration'],
        softwareRequirements: 'A user-supplied proxy server or subscription',
        isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
    ],
  }
}

export function usePageMeta(page: PageKey) {
  const { language, t } = useText()
  const config = useRuntimeConfig()
  const title = computed(() => {
    const names = sitePages.find(item => item.key === page)!.title as Record<string, string>
    return names[language.value] ?? names.en!
  })
  const entry = page in portedPages ? portedPages[page as keyof typeof portedPages] : undefined
  const localized = (field: 'title' | 'description') => entry ? ((entry[field] as Record<string, string>)[language.value] ?? entry[field].en) : undefined
  const content = entry
  useSeoMeta({
    title: () => localized('title') ?? `${title.value} — RainClash`,
    description: () => localized('description') ?? t('RainClash — клиент для управления подключениями.', 'RainClash — a client for managing connections.', 'RainClash — 连接管理客户端。'),
    ...(content ? {
      ogTitle: () => localized('title'),
      ogDescription: () => localized('description'),
      ogUrl: () => canonicalUrl(config.public.siteOrigin, pagePath(language.value, page)),
      ogLocale: () => ({ ru: 'ru_RU', en: 'en_US', 'zh-CN': 'zh_CN' })[language.value],
      ogImage: () => `${config.public.siteOrigin}${ogImagePath}`,
      ogImageWidth: 1200,
      ogImageHeight: 630,
      ogImageAlt: () => t('RainClash — панель управления подключением', 'RainClash — the connection dashboard', 'RainClash — 连接仪表盘'),
      ogSiteName: 'RainClash',
      ogType: 'website',
      twitterCard: 'summary_large_image',
      twitterTitle: () => localized('title'),
      twitterDescription: () => localized('description'),
      twitterImage: () => `${config.public.siteOrigin}${ogImagePath}`,
      themeColor: '#B9ACFF',
    } : {}),
    robots: () => robotsDirective(config.public.siteIndexable, privatePages.includes(page)),
  })
  useHead(() => ({
    htmlAttrs: { lang: language.value },
    link: [
      { rel: 'canonical', href: canonicalUrl(config.public.siteOrigin, pagePath(language.value, page)) },
      ...pageLanguages(page).map(lang => ({ rel: 'alternate' as const, type: 'text/html', hreflang: lang, href: canonicalUrl(config.public.siteOrigin, pagePath(lang, page)) })),
      { rel: 'alternate' as const, type: 'text/html', hreflang: 'x-default', href: canonicalUrl(config.public.siteOrigin, pagePath('en', page)) },
    ],
    script: page === 'index' ? [{ type: 'application/ld+json', innerHTML: JSON.stringify(structuredData(config.public.siteOrigin, language.value, siteSummary[language.value])) }] : [],
  }))
  return { title }
}
