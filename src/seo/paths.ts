import { INGREDIENTS, READY_MADE } from '../data/ingredients'
import { DRINKS } from '../data/drinks'

/** Public pages whose content is fully known at build time. */
export function prerenderPaths(): string[] {
  return [
    '/',
    ...[...INGREDIENTS, ...READY_MADE].map(i => `/ingredient/${i.id}`),
    ...DRINKS.map(d => `/drink/${d.id}`),
    '/sitemap.xml',
  ]
}

/** Pages listed in the sitemap. */
export function sitemapPaths(): string[] {
  return prerenderPaths().filter(p => p !== '/sitemap.xml')
}
