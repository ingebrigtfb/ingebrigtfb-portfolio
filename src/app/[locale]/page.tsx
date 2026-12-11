import { setRequestLocale } from 'next-intl/server'
import HeroSection from '@/components/sections/HeroSection'
import WorkSection from '@/components/sections/WorkSection'
import AboutSection from '@/components/sections/AboutSection'
import ContactSection from '@/components/sections/ContactSection'
import Footer from '@/components/sections/Footer'
import { getAllProjects } from '@/lib/sanity-queries'

export const revalidate = 60

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const projects = await getAllProjects(locale)

  return (
    <>
      <main>
        <HeroSection />
        <WorkSection projects={projects} />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
