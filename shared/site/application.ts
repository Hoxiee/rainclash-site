import { pagePath, type Language } from './routes.ts'
import { canonicalUrl, ogImagePath, siteSummary } from './seo.ts'

export function applicationStructuredData(origin: string, language: Language) {
  return {
    '@type': ['SoftwareApplication', 'SoftwareSourceCode'], '@id': `${origin}/#app`, name: 'RainClash',
    description: siteSummary[language], inLanguage: language,
    applicationCategory: 'UtilitiesApplication', applicationSubCategory: 'mihomo proxy client with Xray compatibility',
    operatingSystem: 'Android, Windows, macOS, Linux',
    url: canonicalUrl(origin, pagePath(language)), installUrl: canonicalUrl(origin, pagePath(language, 'download')),
    screenshot: [`${origin}/assets/screens/desktop-dashboard-dark.webp`, `${origin}/assets/screens/mobile-dashboard-dark.webp`],
    softwareHelp: { '@type': 'CreativeWork', url: canonicalUrl(origin, pagePath(language, 'start')) },
    image: `${origin}${ogImagePath}`, license: 'https://www.gnu.org/licenses/gpl-3.0.html',
    codeRepository: 'https://github.com/Hoxiee/RainClash', sameAs: ['https://github.com/Hoxiee/RainClash'],
    isBasedOn: 'https://github.com/Hoxiee/rain-core',
    featureList: ['Simple connection dashboard', 'Built-in subscription conversion', 'VLESS REALITY', 'Vision', 'XHTTP', 'Xray JSON import', 'sing-box JSON import', 'Clash YAML import', 'Rule routing'],
    softwareRequirements: 'A user-supplied proxy server or subscription',
    isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  }
}
