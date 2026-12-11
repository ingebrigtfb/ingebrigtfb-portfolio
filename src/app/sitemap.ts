import type { MetadataRoute } from 'next'
import { locales } from '@/i18n/config'
import { getAllProjects } from '@/lib/sanity-queries'
import { languageAlternates, siteUrl } from '@/lib/site'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPaths = ['', '/work']
  const projectSlugs = new Set((await Promise.all(locales.map(getAllProjects))).flat().map((p) => p.slug))
  const paths = [...staticPaths, ...[...projectSlugs].map((slug) => `/work/${slug}`)]

  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${siteUrl}/${locale}${path}`,
      changeFrequency: 'monthly' as const,
      priority: path === '' ? 1 : path === '/work' ? 0.8 : 0.6,
      alternates: { languages: languageAlternates(path) },
    }))
  )
}
