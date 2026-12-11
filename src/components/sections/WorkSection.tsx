'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { useTranslations, useLocale } from 'next-intl'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Project } from '@/lib/sanity'
import ProjectStrip from '@/components/ui/ProjectStrip'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const FEATURED_COUNT = 4

export default function WorkSection({ projects }: { projects: Project[] }) {
  const t = useTranslations('work')
  const locale = useLocale()
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion || !headerRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  // Featured projects first, then the rest, in CMS order
  const ordered = [...projects.filter((p) => p.featured), ...projects.filter((p) => !p.featured)]
  const displayedProjects = ordered.slice(0, FEATURED_COUNT)

  return (
    <section ref={sectionRef} id="work" className="py-24 lg:py-32 bg-surface">
      {/* Section Header */}
      <div ref={headerRef} className="text-center mb-12 lg:mb-16 px-6">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
          {t('title')} <span className="text-blue-600">{t('subtitle')}</span>
        </h2>
        <div className="w-16 h-1 bg-blue-600 mx-auto rounded-full mb-6" />
        <p className="text-gray-600 max-w-2xl mx-auto text-lg">{t('description')}</p>
      </div>

      {/* Project Strips */}
      <div className="border-t border-gray-100">
        {displayedProjects.map((project, index) => (
          <ProjectStrip
            key={project._id}
            project={project}
            index={index}
            href={`/${locale}/work/${project.slug}`}
            viewDetailsText={t('viewDetails')}
          />
        ))}
      </div>

      {/* View All Projects */}
      {projects.length > FEATURED_COUNT && (
        <div className="text-center mt-16 px-6">
          <Link
            href={`/${locale}/work`}
            className="group inline-flex items-center gap-3 bg-white hover:bg-gray-50 text-gray-900 border border-gray-200 hover:border-blue-200 px-8 py-4 rounded-full transition-all duration-300 shadow-sm hover:shadow-md"
          >
            <span className="font-medium">{t('viewAll')}</span>
            <span className="text-sm text-gray-500 bg-gray-100 group-hover:bg-blue-100 group-hover:text-blue-600 px-2.5 py-0.5 rounded-full transition-colors">
              {projects.length}
            </span>
            <svg
              className="w-4 h-4 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      )}
    </section>
  )
}
