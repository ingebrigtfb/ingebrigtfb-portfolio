import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'your-project-id',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  useCdn: true,
  apiVersion: '2024-01-01',
})

const builder = imageUrlBuilder(client)

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function urlFor(source: any) {
  return builder.image(source)
}

// Project type interface
export interface Project {
  _id: string
  slug: string
  title: string
  category: string
  description: string
  technologies: string[]
  website: string
  github?: string
  image?: {
    asset?: {
      _id?: string
      url?: string
      width?: number
      height?: number
    }
    alt?: string
  }
  featured: boolean
  nordcode: boolean
  order?: number
  language?: string | null
  location?: string
  launched?: string
  updates?: Array<{ _key?: string; date: string; text: string }>
  // Case study fields (optional)
  challenge?: string
  approach?: string
  result?: string
  testimonial?: {
    quote?: string
    author?: string
    source?: string
  }
}

// Technical Expertise type interface
export interface TechnicalExpertise {
  _id: string
  category: 'frontend' | 'backend' | 'tools'
  skills: string[]
  color: 'teal' | 'emerald' | 'cyan'
  order?: number
}

// About section type interface
export interface About {
  _id: string
  passionateTitle: string
  passionateSubtitle: string
  description1: string
  description2: string
  statistics: Array<{
    value: string
    label: string
    color: 'teal' | 'emerald' | 'cyan' | 'purple'
    order?: number
  }>
  __i18n_lang?: string
} 
/** Resolve a project's image URL, with local fallbacks for projects without a CMS image. */
export function projectImageSrc(project: Pick<Project, 'title' | 'image'>): string | null {
  if (project.image?.asset?.url) return project.image.asset.url
  if (project.title === 'Olav Solberg AS') return '/olavsolberg.png'
  return null
}

/** CSS aspect-ratio for a project's screenshot, so it can be shown uncropped. */
export function projectImageAspect(project: Pick<Project, 'image'>, fallback = 16 / 9): number {
  const w = project.image?.asset?.width
  const h = project.image?.asset?.height
  // Very tall captures (e.g. phone screenshots) are capped and shown from the top
  return w && h ? Math.max(w / h, 1.25) : fallback
}
