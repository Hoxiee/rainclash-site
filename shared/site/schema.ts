import { pagePath, type Language, type PageKey } from './routes.ts'
import { canonicalUrl } from './seo.ts'

export function pageStructuredData(origin: string, language: Language, page: PageKey, title: string, description: string) {
  const url = canonicalUrl(origin, pagePath(language, page))
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite', '@id': `${origin}/#website`, url: origin,
        name: 'RainClash', inLanguage: ['ru', 'en', 'zh-CN'],
      },
      {
        '@type': 'WebPage', '@id': `${url}#webpage`, url, name: title, description, inLanguage: language,
        isPartOf: { '@id': `${origin}/#website` }, about: { '@id': `${origin}/#app` },
        ...(page === 'index' ? {} : { breadcrumb: { '@id': `${url}#breadcrumb` } }),
      },
      ...(page === 'index' ? [] : [{
        '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'RainClash', item: canonicalUrl(origin, pagePath(language)) },
          { '@type': 'ListItem', position: 2, name: title, item: url },
        ],
      }]),
    ],
  }
}
