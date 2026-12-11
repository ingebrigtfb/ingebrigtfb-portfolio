import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import Footer from '@/components/sections/Footer'
import JsonLd from '@/components/JsonLd'
import { projectWork } from '@/lib/structured-data'
import { getAllProjects, getProjectBySlug } from '@/lib/sanity-queries'
import { projectImageAspect, projectImageSrc } from '@/lib/sanity'
import { formatMonth, Review, reviewFor } from '@/lib/format'
import { locales } from '@/i18n/config'
import { languageAlternates, siteUrl } from '@/lib/site'

export const revalidate = 60

type Params = Promise<{ locale: string; slug: string }>

export async function generateStaticParams() {
  const perLocale = await Promise.all(
    locales.map(async (locale) => (await getAllProjects(locale)).map((p) => ({ locale, slug: p.slug })))
  )
  return perLocale.flat()
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params
  const project = await getProjectBySlug(slug, locale)
  if (!project) return {}

  const image = projectImageSrc(project)
  const description = (project.challenge || project.description || '').slice(0, 160)

  return {
    title: `${project.title} – Ingebrigt Furnes Bøe`,
    description,
    alternates: {
      canonical: `${siteUrl}/${locale}/work/${slug}`,
      languages: languageAlternates(`/work/${slug}`),
    },
    openGraph: {
      title: project.title,
      description,
      type: 'article',
      url: `${siteUrl}/${locale}/work/${slug}`,
      images: image ? [{ url: image }] : undefined,
    },
  }
}

export default async function CaseStudyPage({ params }: { params: Params }) {
  const { locale, slug } = await params
  setRequestLocale(locale)
  const [project, allProjects, t, tAll] = await Promise.all([
    getProjectBySlug(slug, locale),
    getAllProjects(locale),
    getTranslations({ locale, namespace: 'caseStudy' }),
    getTranslations({ locale }),
  ])

  if (!project) notFound()

  const image = projectImageSrc(project)
  const currentIndex = allProjects.findIndex((p) => p.slug === project.slug)
  const next = allProjects.length > 1 ? allProjects[(currentIndex + 1) % allProjects.length] : null
  const launched = formatMonth(project.launched, locale)
  const meta = [project.location, launched && `${t('launched')} ${launched}`].filter(Boolean).join(' · ')

  // Sanity testimonial first, then a matching Google review
  const review = project.testimonial?.quote
    ? { quote: project.testimonial.quote, author: [project.testimonial.author, project.testimonial.source].filter(Boolean).join(', ') }
    : (() => {
        const r = reviewFor(project.title, tAll.raw('reviews') as Review[])
        return r ? { quote: r.quote, author: `${r.author}, ${tAll('work.reviewSource')}` } : null
      })()

  const sections = [
    { label: t('challenge'), body: project.challenge },
    { label: t('approach'), body: project.approach },
    { label: t('result'), body: project.result },
  ].filter((s) => s.body)

  return (
    <>
      <JsonLd data={projectWork(project, locale, image)} />
      <main className="container mx-auto px-6 pb-24 pt-32 lg:px-8 lg:pt-44">
        <article className="max-w-5xl">
          <Link href={`/${locale}/work`} className="text-sm text-muted hover:text-ink">
            ← {t('back')}
          </Link>

          <h1 className="mt-8 text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[1.0] tracking-[-0.03em]">{project.title}</h1>
          {meta && <p className="mt-3 text-lg text-muted">{meta}</p>}
          <p className="mt-8 max-w-3xl text-xl leading-relaxed lg:text-2xl">{project.description}</p>

          {image && (
            <div className="relative mt-14 overflow-hidden rounded-2xl border border-line bg-white" style={{ aspectRatio: projectImageAspect(project) }}>
              <Image src={image} alt={project.image?.alt || project.title} fill priority className="object-cover object-top" sizes="(max-width: 1024px) 100vw, 1024px" />
            </div>
          )}

          <div className="mt-14 grid gap-12 lg:grid-cols-12">
            <div className="space-y-10 lg:col-span-8">
              {sections.map((s) => (
                <section key={s.label}>
                  <h2 className="font-bold">{s.label}</h2>
                  <p className="mt-2 whitespace-pre-line text-lg leading-relaxed">{s.body}</p>
                </section>
              ))}

              {project.updates && project.updates.length > 0 && (
                <section>
                  <h2 className="font-bold">{t('after')}</h2>
                  <ul className="mt-3 divide-y divide-line border-y border-line">
                    {project.updates.map((u) => (
                      <li key={u._key ?? u.date + u.text} className="flex gap-6 py-3">
                        <span className="w-24 shrink-0 font-bold">{formatMonth(u.date, locale)}</span>
                        <span>{u.text}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {review && (
                <figure className="border-l-2 border-ink pl-5">
                  <blockquote className="text-2xl leading-snug">“{review.quote}”</blockquote>
                  <figcaption className="mt-3 text-sm text-muted">{review.author}</figcaption>
                </figure>
              )}
            </div>

            <aside className="space-y-6 text-muted lg:col-span-4">
              <p>
                <span className="block font-bold text-ink">{t('stack')}</span>
                {project.technologies.map((s) => s.trim()).join(', ')}
              </p>
              {project.nordcode && <p>{t('builtWith')}</p>}
              <p className="flex flex-col gap-2 text-ink">
                {project.website && (
                  <a href={project.website} target="_blank" rel="noopener noreferrer" className="text-link self-start">
                    {t('visitWebsite')}
                  </a>
                )}
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-link self-start">
                    {t('sourceCode')}
                  </a>
                )}
              </p>
            </aside>
          </div>

          {next && next.slug !== project.slug && (
            <p className="mt-20 border-t border-line pt-8">
              <span className="block text-sm text-muted">{t('nextProject')}</span>
              <Link href={`/${locale}/work/${next.slug}`} className="text-link text-2xl font-bold lg:text-3xl">
                {next.title} →
              </Link>
            </p>
          )}
        </article>
      </main>
      <Footer />
    </>
  )
}
