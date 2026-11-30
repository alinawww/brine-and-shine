import { type RouteConfig, route, index } from '@react-router/dev/routes'

export default [
  index('pages/Home.tsx'),
  route('ingredient/:slug', 'pages/Guide.tsx'),
  route('drink/:slug', 'pages/DrinkDetail.tsx'),
  route('build', 'pages/Builder.tsx', { id: 'build' }),
  route('build/:slug', 'pages/Builder.tsx', { id: 'build-slug' }),
  route('jars', 'pages/MyJars.tsx'),
  route('jars/:id', 'pages/JarDetail.tsx'),
  route('sitemap.xml', 'routes/sitemap.ts'),
  route('*', 'pages/NotFound.tsx'),
] satisfies RouteConfig
