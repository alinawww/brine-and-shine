import type { MetaDescriptor } from 'react-router'

export const SITE_URL = 'https://www.brinenshine.com'
export const SITE_NAME = 'Brine & Shine'
export const DEFAULT_DESCRIPTION =
  "Pick an ingredient. We'll set you up with a brine ratio, a spice blend, and a timeline that doesn't lie."

interface PageMeta {
  title: string
  description?: string
  /** Path for the canonical URL; omit for pages that shouldn't be indexed. */
  path?: string
  noindex?: boolean
}

/** Title, description, canonical and social tags for a route's `meta` export. */
export function pageMeta({ title, description = DEFAULT_DESCRIPTION, path, noindex }: PageMeta): MetaDescriptor[] {
  const fullTitle = title === SITE_NAME ? title : `${title} | ${SITE_NAME}`
  const image = `${SITE_URL}/og-image.png`
  const tags: MetaDescriptor[] = [
    { title: fullTitle },
    { name: 'description', content: description },
    { property: 'og:site_name', content: SITE_NAME },
    { property: 'og:title', content: fullTitle },
    { property: 'og:description', content: description },
    { property: 'og:image', content: image },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: fullTitle },
    { name: 'twitter:description', content: description },
    { name: 'twitter:image', content: image },
  ]
  if (path !== undefined) {
    const url = `${SITE_URL}${path}`
    tags.push({ tagName: 'link', rel: 'canonical', href: url }, { property: 'og:url', content: url })
  }
  if (noindex) tags.push({ name: 'robots', content: 'noindex' })
  return tags
}
