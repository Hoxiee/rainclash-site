import { docRoutes } from '../docs/catalogue.ts'
import { isTranslated, languages } from './languages.ts'
import { pagePath, sitePages } from './routes.ts'

export const prerenderRoutes = [...new Set(['/', ...languages.flatMap(language => sitePages.filter(page => isTranslated(language, page.key)).map(page => pagePath(language, page.key))), ...docRoutes])]
