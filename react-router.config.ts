import type { Config } from '@react-router/dev/config'
import { prerenderPaths } from './src/seo/paths'

export default {
  appDirectory: 'src',
  // No server: public pages become static HTML at build time, and the rest
  // (jars, builder) boot from the SPA fallback page.
  ssr: false,
  prerender: () => prerenderPaths(),
} satisfies Config
