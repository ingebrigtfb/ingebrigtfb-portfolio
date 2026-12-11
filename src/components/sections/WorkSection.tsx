'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { useTranslations, useLocale } from 'next-intl'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Project } from '@/lib/sanity'
import ProjectCover from '@/components/work/ProjectCover'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const FEATURED_COUNT = 4
const pad = (n: number) => String(n).padStart(2, '0')

export default function WorkSection({ projects }: { projects: Project[] }) {
  const t = useTranslations('work')
  const locale = useLocale()
  const sectionRef = useRef<HTMLElement>(null)

  // Featured projects first, then the rest, in CMS order
  const ordered = [...projects.filter((p) => p.featured), ...projects.filter((p) => !p.featured)]
  const displayed = ordered.slice(0, FEATURED_COUNT)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const mm = gsap.matchMedia(sectionRef)
    const ctx = gsap.context(() => {
      // Heading words rise out of their masks
      gsap.from('[data-heading-word]', {
        yPercent: 110,
        duration: 1.2,
        ease: 'expo.out',
        stagger: 0.08,
        scrollTrigger: { trigger: '[data-heading]', start: 'top 85%', once: true },
      })

      // Stacked cards (desktop): each card shrinks and dims as the next one slides over it
      mm.add('(min-width: 1024px)', () => {
        const cards = gsap.utils.toArray<HTMLElement>('[data-card]')
        cards.forEach((card, i) => {
          const next = cards[i + 1]
          if (!next) return
          const inner = card.querySelector('[data-card-inner]')
          gsap.to(inner, {
            scale: 0.9,
            filter: 'brightness(0.7)',
            ease: 'none',
            scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 20%', scrub: true },
          })
        })
      })

      // Mobile: simple rise per card
      mm.add('(max-width: 1023px)', () => {
        gsap.utils.toArray<HTMLElement>('[data-card]').forEach((card) => {
          gsap.from(card, {
            opacity: 0,
            y: 60,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: { trigger: card, start: 'top 88%', once: true },
          })
        })
      })
    }, sectionRef)

    return () => {
      ctx.revert()
      mm.revert()
    }
  }, [])

  return (
    <section ref={sectionRef} id="work" className="relative bg-[#FAFAFA] py-24 lg:py-40">
      <div className="container mx-auto px-6 lg:px-8">
        {/* ---------- Header ---------- */}
        <div className="mb-10 flex items-center justify-between border-b border-gray-200 pb-6 text-xs uppercase tracking-[0.2em] text-gray-500 lg:mb-16">
          <span>[ 02 — {t('sectionLabel')} ]</span>
          <span className="tabular-nums">
            {pad(displayed.length)} / {pad(projects.length)}
          </span>
        </div>

        <div className="mb-16 flex flex-col gap-8 lg:mb-24 lg:flex-row lg:items-end lg:justify-between">
          <h2
            data-heading
            className="text-[clamp(3.5rem,11vw,11rem)] font-semibold leading-[0.85] tracking-[-0.06em] text-gray-950"
          >
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-heading-word className="inline-block">
                {t('headingA')}
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.12em] pl-[0.6em]">
              <span
                data-heading-word
                className="inline-block font-serif font-normal italic tracking-[-0.02em] text-blue-600"
              >
                {t('headingB')}
              </span>
            </span>
          </h2>

          <div className="flex max-w-sm flex-col gap-6 lg:items-end lg:pb-4 lg:text-right">
            <p className="text-lg leading-relaxed text-gray-600">{t('description')}</p>
            <Link
              href={`/${locale}/work`}
              className="group inline-flex items-center gap-3 self-start rounded-full border border-gray-300 py-2 pl-5 pr-2 text-sm font-medium text-gray-950 transition-colors duration-300 hover:border-gray-950 lg:self-end"
            >
              {t('viewAll')}
              <span className="rounded-full bg-gray-950 px-2.5 py-1 text-xs tabular-nums text-white">
                {pad(projects.length)}
              </span>
            </Link>
          </div>
        </div>

        {/* ---------- Stacked cards ---------- */}
        <ol className="flex flex-col gap-8 lg:gap-[12vh]">
          {displayed.map((project, i) => (
            <li
              key={project._id}
              data-card
              className="lg:sticky"
              style={{ top: `calc(6rem + ${i * 1.75}rem)` }}
            >
              <Link
                href={`/${locale}/work/${project.slug}`}
                data-card-inner
                className="group grid origin-top overflow-hidden rounded-[2rem] bg-gray-950 text-white shadow-[0_30px_80px_-20px_rgba(0,0,0,0.35)] lg:h-[calc(100svh-10rem)] lg:max-h-[760px] lg:grid-cols-12"
              >
                {/* Info */}
                <div className="flex flex-col justify-between gap-10 p-8 lg:col-span-5 lg:p-12">
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-white/50">
                    <span className="tabular-nums">({pad(i + 1)})</span>
                    <span className="flex items-center gap-2">
                      {project.category}
                      {project.nordcode && (
                        <span className="rounded-full border border-blue-400/40 px-2 py-0.5 text-[10px] tracking-[0.15em] text-blue-300">
                          Nordcode
                        </span>
                      )}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-[clamp(2.2rem,3.8vw,4rem)] font-semibold leading-[0.95] tracking-[-0.045em] [overflow-wrap:anywhere]">
                      {project.title}
                    </h3>
                    <p className="mt-6 line-clamp-3 max-w-md text-base leading-relaxed text-white/60 lg:text-lg">
                      {project.challenge || project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-end justify-between gap-6">
                    <ul className="flex max-w-[70%] flex-wrap gap-2">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <li key={tech} className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/70">
                          {tech}
                        </li>
                      ))}
                    </ul>
                    <span className="inline-flex items-center gap-3 text-sm font-medium">
                      <span className="hidden sm:inline">{t('viewDetails')}</span>
                      <span className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-white text-gray-950">
                        <span className="absolute inset-0 scale-0 rounded-full bg-blue-600 transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] group-hover:scale-100" />
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          className="relative h-5 w-5 transition-all duration-500 group-hover:-rotate-45 group-hover:text-white"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={1.75}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
                        </svg>
                      </span>
                    </span>
                  </div>
                </div>

                {/* Image */}
                <div className="relative p-3 pt-0 lg:col-span-7 lg:p-3 lg:pl-0">
                  <div className="relative aspect-[16/10] h-full w-full overflow-hidden rounded-[1.5rem] bg-white/5 [container-type:inline-size] lg:aspect-auto">
                    <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.04]">
                      <ProjectCover project={project} sizes="(max-width: 1024px) 100vw, 60vw" />
                    </div>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
