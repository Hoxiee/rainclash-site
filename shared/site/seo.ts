export const ogImagePath = '/assets/img/og-rainclash.png'

export const siteSummary = {
  "ru": "mihomo для всех: бесплатный прокси-клиент для Android, Windows, macOS и Linux. Совместимость с Xray, VLESS REALITY, XHTTP и встроенная конвертация подписок.",
  "en": "mihomo for everyone: a free proxy client for Android, Windows, macOS and Linux. Xray compatibility, VLESS REALITY, XHTTP and built-in subscription conversion.",
  "zh-CN": "人人都能用的 mihomo 代理客户端：免费开源，支持 Android、Windows、macOS 和 Linux，兼容 Xray、VLESS REALITY 和 XHTTP，内置订阅转换。"
} as const

// Cloudflare Pages answers every directory page with a 308 to its trailing-slash URL, so that URL is the canonical one.
export const canonicalUrl = (origin: string, path: string): string => `${origin}${path.endsWith('/') ? path : `${path}/`}`

export function normalizeOrigin(value = 'https://rainclash.app'): string {
  const url = new URL(value)
  if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password
    || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('Site origin must be an HTTP(S) origin without credentials, path, query or fragment')
  }
  return url.origin
}

export function robotsDirective(indexable: boolean, privatePage = false): string {
  return indexable && !privatePage ? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' : 'noindex, nofollow'
}
