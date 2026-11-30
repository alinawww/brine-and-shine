import { SITE_URL } from '../seo/meta'
import { sitemapPaths } from '../seo/paths'

/** Prerendered to build/client/sitemap.xml. */
export function loader() {
  const urls = sitemapPaths()
    .map(p => `  <url><loc>${SITE_URL}${p}</loc></url>`)
    .join('\n')
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } })
}
