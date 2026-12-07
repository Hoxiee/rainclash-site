import { pageLanguages, pagePath, privatePages, sitePages, type PageKey } from '~~/shared/site/routes'
import { canonicalUrl, ogImagePath, robotsDirective } from '~~/shared/site/seo'
import { pageStructuredData } from '~~/shared/site/schema'
import { portedPages } from '~~/shared/site/content'

export function usePageMeta(page: PageKey, metadata?: { title: Record<string, string | undefined>, description: Record<string, string | undefined> }) {
  const { language, t } = useText()
  const config = useRuntimeConfig()
  const title = computed(() => {
    const names = sitePages.find(item => item.key === page)!.title as Record<string, string>
    return names[language.value] ?? names.en!
  })
  const entry = metadata ?? (page in portedPages ? portedPages[page as keyof typeof portedPages] : undefined)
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
      ogImageAlt: () => t('RainClash — mihomo для всех, совместимость с Xray', 'RainClash — mihomo for everyone, Xray compatibility', 'RainClash — 人人都能用的 mihomo，兼容 Xray'),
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
    script: privatePages.includes(page) ? [] : [{ key: 'page-schema', type: 'application/ld+json', innerHTML: JSON.stringify(pageStructuredData(config.public.siteOrigin, language.value, page, localized('title') ?? title.value, localized('description') ?? title.value)).replace(/</g, '\\u003c') }],
  }))
  return { title }
}
