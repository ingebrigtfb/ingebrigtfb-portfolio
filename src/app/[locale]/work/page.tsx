import type { Metadata } from 'next'
import Link from 'next/link'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import Footer from '@/components/sections/Footer'
import ProjectCover from '@/components/work/ProjectCover'
import { getAllProjects } from '@/lib/sanity-queries'
import { languageAlternates, siteUrl } from '@/lib/site'

export const revalidate = 60

type Params = Promise<{ locale: string }>

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'work' })
  return {
    title: `${t('indexTitle')} – Ingebrigt Furnes Bøe`,
    description: t('indexDescription'),
    alternates: { canonical: `${siteUrl}/${locale}/work`, languages: languageAlternates('/work') },
  }
}

export default async function WorkIndexPage({ params }: { params: Params }) {
  const { locale } = await params
  setRequestLocale(locale)
  const [projects, t] = await Promise.all([getAllProjects(locale), getTranslations({ locale, namespace: 'work' })])

  return (
    <>
      <main className="container mx-auto px-6 pb-24 pt-32 lg:px-8 lg:pt-44">
        <h1 className="text-[clamp(2.5rem,6vw,5rem)] font-bold leading-none tracking-[-0.03em]">{t('indexTitle')}</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted">{t('indexDescription')}</p>

        <ul className="mt-14 border-t border-line">
          {projects.map((project) => {
            const year = project.launched?.slice(0, 4)
            const meta = [project.location, year].filter(Boolean).join(', ') || project.category
            return (
              <li key={project._id} className="border-b border-line">
                <Link
                  href={`/${locale}/work/${project.slug}`}
                  className="group grid grid-cols-[1fr_auto] items-center gap-6 py-6 sm:grid-cols-[1fr_12rem_8rem]"
                >
                  <span className="text-2xl font-bold tracking-[-0.02em] group-hover:underline group-hover:decoration-accent group-hover:decoration-[3px] group-hover:underline-offset-[6px] lg:text-3xl">{project.title}</span>
                  <span className="hidden text-muted sm:block">{meta}</span>
                  <span className="relative block h-12 w-20 overflow-hidden rounded border border-line bg-white sm:h-16 sm:w-full">
                    <ProjectCover project={project} sizes="128px" />
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </main>
      <Footer />
    </>
  )
}
