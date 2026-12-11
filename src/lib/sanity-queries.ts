import { client, Project, TechnicalExpertise, About } from './sanity'
import { locales } from '@/i18n/config'

// Revalidate CMS content at most once a minute (ISR)
const fetchOptions = { next: { revalidate: 60 } }

/**
 * Language filter for documents managed by @sanity/document-internationalization.
 * A document is shown for `$lang` when:
 *  - it is in `$lang`, or
 *  - it has no language set (legacy docs), or
 *  - it is in another language and has no translation into `$lang` (fallback)
 */
const languageFilter = `(
  language == $lang ||
  !defined(language) ||
  count(*[_type == "translation.metadata" && references(^._id)].translations[_key == $lang]) == 0
)`

const projectFields = `
  _id,
  "slugCurrent": slug.current,
  title,
  category,
  description,
  technologies,
  website,
  github,
  image {
    asset->{
      _id,
      url,
      "width": metadata.dimensions.width,
      "height": metadata.dimensions.height
    },
    alt
  },
  featured,
  nordcode,
  order,
  language,
  location,
  launched,
  "updates": updates[defined(date)] | order(date desc) { _key, date, text },
  challenge,
  approach,
  result,
  testimonial
`

const projectsQuery = `*[_type == "project" && ${languageFilter}] | order(order asc, _createdAt desc) {${projectFields}}`

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/æ/g, 'ae')
    .replace(/ø/g, 'o')
    .replace(/å/g, 'a')
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

type RawProject = Omit<Project, 'slug'> & { slugCurrent?: string | null }

function withSlug(projects: RawProject[]): Project[] {
  return projects.map(({ slugCurrent, ...p }) => ({
    ...p,
    slug: slugCurrent || slugify(p.title),
  }))
}

export async function getAllProjects(language: string = 'en'): Promise<Project[]> {
  try {
    const projects = await client.fetch<RawProject[]>(projectsQuery, { lang: language }, fetchOptions)
    return withSlug(projects)
  } catch (error) {
    console.error('Error fetching projects:', error)
    return []
  }
}

export async function getFeaturedProjects(language: string = 'en'): Promise<Project[]> {
  const projects = await getAllProjects(language)
  return projects.filter((p) => p.featured)
}

/** Find a project by slug, falling back to the other locale(s) if it only exists there. */
export async function getProjectBySlug(slug: string, language: string = 'en'): Promise<Project | null> {
  const searchOrder = [language, ...locales.filter((l) => l !== language)]
  for (const lang of searchOrder) {
    const match = (await getAllProjects(lang)).find((p) => p.slug === slug)
    if (match) return match
  }
  return null
}

const technicalExpertiseQuery = `*[_type == "technicalExpertise"] | order(order asc, _createdAt asc) {
  _id,
  category,
  skills,
  color,
  order
}`

export async function getTechnicalExpertise(): Promise<TechnicalExpertise[]> {
  try {
    return await client.fetch<TechnicalExpertise[]>(technicalExpertiseQuery, {}, fetchOptions)
  } catch (error) {
    console.error('Error fetching technical expertise:', error)
    return []
  }
}

const aboutQuery = `*[_type == "about" && ${languageFilter}] | order(select(language == $lang => 0, !defined(language) => 1, 2))[0] {
  _id,
  passionateTitle,
  passionateSubtitle,
  description1,
  description2,
  statistics | order(order asc) {
    value,
    label,
    color,
    order
  },
  language
}`

export async function getAboutContent(language: string = 'en'): Promise<About | null> {
  try {
    return await client.fetch<About | null>(aboutQuery, { lang: language }, fetchOptions)
  } catch (error) {
    console.error('Error fetching about content:', error)
    return null
  }
}
