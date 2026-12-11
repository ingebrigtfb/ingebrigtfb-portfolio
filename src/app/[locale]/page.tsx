import { setRequestLocale } from 'next-intl/server'
import HeroSection from '../../components/sections/HeroSection'
import AboutSection from '../../components/sections/AboutSection'
import WorkSection from '../../components/sections/WorkSection'
import ServicesSection from '../../components/sections/ServicesSection'
import ContactSection from '../../components/sections/ContactSection'
import Footer from '../../components/sections/Footer'
import { getAllProjects, getAboutContent, getTechnicalExpertise } from '@/lib/sanity-queries'

export const revalidate = 60

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)

  const [projects, about, technicalExpertise] = await Promise.all([
    getAllProjects(locale),
    getAboutContent(locale),
    getTechnicalExpertise(),
  ])

  return (
    <main className="min-h-screen">
      <HeroSection />
      <AboutSection aboutContent={about} technicalExpertise={technicalExpertise} />
      <WorkSection projects={projects} />
      <ServicesSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
