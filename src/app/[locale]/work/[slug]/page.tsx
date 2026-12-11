import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import Footer from '@/components/sections/Footer'
import { getAllProjects, getProjectBySlug } from '@/lib/sanity-queries'
import { projectImageSrc } from '@/lib/sanity'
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
  const [project, allProjects, t] = await Promise.all([
    getProjectBySlug(slug, locale),
    getAllProjects(locale),
    getTranslations({ locale, namespace: 'caseStudy' }),
  ])

  if (!project) notFound()

  const image = projectImageSrc(project)
  const currentIndex = allProjects.findIndex((p) => p.slug === project.slug)
  const next = allProjects.length > 1 ? allProjects[(currentIndex + 1) % allProjects.length] : null

  const sections = [
    { label: t('challenge'), body: project.challenge },
    { label: t('approach'), body: project.approach },
    { label: t('result'), body: project.result },
  ].filter((s) => s.body)

  return (
    <>
      <main className="min-h-screen bg-white pt-28 lg:pt-36">
        <article className="container mx-auto px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <Link
              href={`/${locale}/work`}
              className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors mb-10"
            >
              <span aria-hidden="true">←</span> {t('back')}
            </Link>

            {/* Header */}
            <header className="mb-12">
              <div className="flex flex-wrap items-center gap-3 mb-4 text-sm">
                <span className="font-medium text-blue-600">{project.category}</span>
                {project.nordcode && (
                  <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-0.5 rounded">Nordcode</span>
                )}
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-6">
                {project.title}
              </h1>
              <p className="text-lg lg:text-xl text-gray-600 leading-relaxed max-w-3xl">{project.description}</p>
            </header>

            {/* Hero image */}
            {image && (
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-gray-100 mb-16">
                <Image
                  src={image}
                  alt={project.image?.alt || project.title}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 1024px"
                />
              </div>
            )}

            <div className="grid lg:grid-cols-12 gap-12 mb-20">
              {/* Meta sidebar */}
              <aside className="lg:col-span-4 space-y-8 lg:order-2">
                <div>
                  <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">{t('stack')}</h2>
                  <ul className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <li key={tech} className="text-sm text-gray-700 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col gap-3">
                  {project.website && (
                    <a
                      href={project.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-medium py-3 px-6 rounded-full transition-colors"
                    >
                      {t('visitWebsite')} <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 border border-gray-300 text-gray-700 hover:border-gray-900 hover:text-gray-900 font-medium py-3 px-6 rounded-full transition-colors"
                    >
                      {t('sourceCode')} <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
                {project.nordcode && <p className="text-sm text-gray-500">{t('builtWith')}</p>}
              </aside>

              {/* Case study body */}
              <div className="lg:col-span-8 lg:order-1 space-y-12">
                {sections.map((s) => (
                  <section key={s.label}>
                    <h2 className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-3">{s.label}</h2>
                    <p className="text-lg text-gray-700 leading-relaxed whitespace-pre-line">{s.body}</p>
                  </section>
                ))}

                {project.testimonial?.quote && (
                  <figure className="border-l-4 border-blue-600 pl-6 py-2">
                    <blockquote className="text-2xl lg:text-3xl font-medium text-gray-900 leading-snug">
                      “{project.testimonial.quote}”
                    </blockquote>
                    {(project.testimonial.author || project.testimonial.source) && (
                      <figcaption className="mt-4 text-sm text-gray-500">
                        {[project.testimonial.author, project.testimonial.source].filter(Boolean).join(' · ')}
                      </figcaption>
                    )}
                  </figure>
                )}
              </div>
            </div>

            {/* Next project + CTA */}
            <nav className="grid sm:grid-cols-2 gap-6 border-t border-gray-100 pt-12 pb-24" aria-label={t('nextProject')}>
              {next && next.slug !== project.slug ? (
                <Link href={`/${locale}/work/${next.slug}`} className="group block">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{t('nextProject')}</span>
                  <span className="block mt-2 text-2xl lg:text-3xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {next.title} <span aria-hidden="true">→</span>
                  </span>
                </Link>
              ) : (
                <span />
              )}
              <div className="sm:text-right">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{t('ctaTitle')}</span>
                <Link
                  href={`/${locale}#contact`}
                  className="block mt-2 text-2xl lg:text-3xl font-bold text-gray-900 hover:text-blue-600 transition-colors"
                >
                  {t('ctaButton')} <span aria-hidden="true">→</span>
                </Link>
              </div>
            </nav>
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}
