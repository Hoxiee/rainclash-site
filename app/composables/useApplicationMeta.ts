import { applicationStructuredData } from '~~/shared/site/application'

export function useApplicationMeta() {
  const { language } = useText()
  const config = useRuntimeConfig()
  useHead(() => ({
    script: [{ key: 'app-schema', type: 'application/ld+json', innerHTML: JSON.stringify({
      '@context': 'https://schema.org', ...applicationStructuredData(config.public.siteOrigin, language.value),
    }).replace(/</g, '\\u003c') }],
  }))
}
