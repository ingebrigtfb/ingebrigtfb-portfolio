import { siteUrl } from '@/lib/site'
import { SOCIAL_LINKS } from '@/lib/contact'
import type { Project } from '@/lib/sanity'

export const PERSON_ID = `${siteUrl}/#person`
export const ORG_ID = `${siteUrl}/#nordcode`
export const WEBSITE_ID = `${siteUrl}/#website`

const t = (locale: string, no: string, en: string) => (locale === 'no' ? no : en)
const inLanguage = (locale: string) => (locale === 'no' ? 'nb-NO' : 'en')

/** Who the site is about. Rendered on every page so answer engines always see the same entity. */
export function siteGraph(locale: string) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: 'Ingebrigt Furnes Bøe',
        givenName: 'Ingebrigt',
        familyName: 'Furnes Bøe',
        url: `${siteUrl}/${locale}`,
        image: `${siteUrl}/ingebrigt3.png`,
        jobTitle: t(locale, 'Utvikler, medgründer og styreleder', 'Developer, co-founder and chairman'),
        description: t(
          locale,
          'Utvikler og medgründer av Nordcode AS i Bergen. Lager nettsider, apper og systemer for bedrifter, og følger opp etter lansering.',
          'Developer and co-founder of Nordcode AS in Bergen. Builds websites, apps and systems for businesses, and follows up after launch.'
        ),
        worksFor: { '@id': ORG_ID },
        address: { '@type': 'PostalAddress', addressLocality: 'Bergen', addressCountry: 'NO' },
        alumniOf: { '@type': 'EducationalOrganization', name: 'Noroff Fagskole' },
        knowsAbout: ['Web development', 'App development', 'Next.js', 'React', 'TypeScript', 'Sanity CMS', 'Headless CMS'],
        sameAs: SOCIAL_LINKS.map((l) => l.href),
      },
      {
        '@type': 'Organization',
        '@id': ORG_ID,
        name: 'Nordcode AS',
        url: 'https://www.nordcode.no',
        founder: { '@id': PERSON_ID },
        address: { '@type': 'PostalAddress', addressLocality: 'Bergen', addressCountry: 'NO' },
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: siteUrl,
        name: 'Ingebrigt Furnes Bøe',
        inLanguage: ['nb-NO', 'en'],
        about: { '@id': PERSON_ID },
        publisher: { '@id': PERSON_ID },
      },
    ],
  }
}

/** The homepage is a profile page about the person. */
export function profilePage(locale: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: `${siteUrl}/${locale}`,
    inLanguage: inLanguage(locale),
    isPartOf: { '@id': WEBSITE_ID },
    mainEntity: { '@id': PERSON_ID },
  }
}

/** A case study page describes one piece of client work. */
export function projectWork(project: Project, locale: string, imageUrl: string | null) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    url: `${siteUrl}/${locale}/work/${project.slug}`,
    description: project.challenge || project.description,
    inLanguage: inLanguage(locale),
    creator: project.nordcode ? [{ '@id': PERSON_ID }, { '@id': ORG_ID }] : { '@id': PERSON_ID },
    isPartOf: { '@id': WEBSITE_ID },
    ...(project.launched && { dateCreated: project.launched }),
    ...(project.location && { locationCreated: { '@type': 'Place', name: project.location } }),
    ...(project.website && { sameAs: project.website }),
    ...(imageUrl && { image: imageUrl.startsWith('/') ? `${siteUrl}${imageUrl}` : imageUrl }),
    keywords: project.technologies.map((s) => s.trim()).join(', '),
  }
}
