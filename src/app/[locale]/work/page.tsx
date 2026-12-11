import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import Footer from '@/components/sections/Footer'
import { getAllProjects } from '@/lib/sanity-queries'
import WorkIndex from '@/components/work/WorkIndex'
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
  const projects = await getAllProjects(locale)

  return (
    <>
      <main className="min-h-screen bg-[#FAFAFA]">
        <WorkIndex projects={projects} />
      </main>
      <Footer />
    </>
  )
}
