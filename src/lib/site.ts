import { locales } from '@/i18n/config'

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://ingebrigtfb-portfolio.vercel.app').replace(/\/$/, '')

/** hreflang alternates for a locale-independent path, e.g. "/work/foo" or "" for home. */
export function languageAlternates(path: string = '') {
  return {
    ...Object.fromEntries(locales.map((l) => [l === 'no' ? 'nb' : l, `${siteUrl}/${l}${path}`])),
    'x-default': `${siteUrl}/no${path}`,
  }
}
