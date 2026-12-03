export const ogImagePath = '/assets/img/og.png'

export const siteSummary = {
  "ru": "Бесплатный прокси-клиент для Android, Windows, macOS и Linux. Пропатченный mihomo, VLESS REALITY, XHTTP и импорт Xray; совместимость проверяет лаборатория rain-core.",
  "en": "Free proxy client for Android, Windows, macOS and Linux. Patched mihomo, VLESS REALITY, XHTTP and Xray import, with real-server tests in the rain-core lab.",
  "zh-CN": "适用于 Android、Windows、macOS 和 Linux 的免费代理客户端。mihomo 补丁内核、VLESS REALITY、XHTTP、Xray 导入，兼容性由 rain-core 实验室验证。"
} as const

// Cloudflare Pages answers every directory page with a 308 to its trailing-slash URL, so that URL is the canonical one.
export const canonicalUrl = (origin: string, path: string): string => `${origin}${path.endsWith('/') ? path : `${path}/`}`

export function normalizeOrigin(value = 'https://rainclash.pages.dev'): string {
  const url = new URL(value)
  if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password
    || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('Site origin must be an HTTP(S) origin without credentials, path, query or fragment')
  }
  return url.origin
}

export function robotsDirective(indexable: boolean, privatePage = false): string {
  return indexable && !privatePage ? 'index, follow, max-image-preview:large' : 'noindex, nofollow'
}
