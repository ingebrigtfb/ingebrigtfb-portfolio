'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Project } from '@/lib/sanity'
import { formatMonth, Review, reviewFor } from '@/lib/format'
import ProjectCover from '@/components/work/ProjectCover'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const SHOWN = 4

export default function WorkSection({ projects }: { projects: Project[] }) {
  const t = useTranslations('work')
  const tAll = useTranslations()
  const locale = useLocale()
  const sectionRef = useRef<HTMLElement>(null)

  const reviews = tAll.raw('reviews') as Review[]
  // Featured first, then client work done with Nordcode, in CMS order
  const ordered = [
    ...projects.filter((p) => p.featured),
    ...projects.filter((p) => !p.featured && p.nordcode),
    ...projects.filter((p) => !p.featured && !p.nordcode),
  ]
  const shown = ordered.slice(0, SHOWN)
  const unmatchedReviews = reviews.filter((r) => !shown.some((p) => reviewFor(p.title, [r])))

  // The page's one motion device: on desktop, each card settles back as the next one covers it
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const mm = gsap.matchMedia(sectionRef)
    mm.add('(min-width: 1024px)', () => {
      const cards = gsap.utils.toArray<HTMLElement>('[data-card]')
      cards.forEach((card, i) => {
        const next = cards[i + 1]
        if (!next) return
        gsap.to(card.querySelector('[data-card-inner]'), {
          scale: 0.94,
          ease: 'none',
          scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 20%', scrub: true },
        })
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <section ref={sectionRef} id="work" className="container mx-auto scroll-mt-16 border-t border-line px-6 py-20 lg:px-8 lg:py-28">
      <h2 className="max-w-4xl text-[clamp(2rem,4.5vw,3.75rem)] font-bold leading-[1.05] tracking-[-0.025em]">
        {t('heading')}
      </h2>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{t('intro')}</p>

      <ol className="mt-14 flex flex-col gap-6 lg:mt-20 lg:gap-[10vh]">
        {shown.map((project, i) => {
          const review = reviewFor(project.title, reviews)
          const launched = formatMonth(project.launched, locale)
          const meta = [project.location, launched && `${t('launched')} ${launched}`].filter(Boolean).join(' · ')
          return (
            <li key={project._id} data-card className="lg:sticky" style={{ top: `calc(5rem + ${i * 1.25}rem)` }}>
              <article
                data-card-inner
                className="grid origin-top overflow-hidden rounded-2xl border border-line bg-white lg:grid-cols-12"
              >
                <div className="flex flex-col gap-6 p-7 lg:col-span-5 lg:p-10">
                  <div>
                    <h3 className="text-3xl font-bold tracking-[-0.02em] lg:text-4xl">
                      <Link href={`/${locale}/work/${project.slug}`} className="hover:text-accent">
                        {project.title}
                      </Link>
                    </h3>
                    {meta && <p className="mt-2 text-muted">{meta}</p>}
                  </div>

                  <p className="line-clamp-4 leading-relaxed">{project.challenge || project.description}</p>

                  {review && (
                    <figure className="border-l-2 border-ink pl-4">
                      <blockquote className="text-lg leading-snug">“{review.quote}”</blockquote>
                      <figcaption className="mt-2 text-sm text-muted">
                        {review.author}, {t('reviewSource')}
                      </figcaption>
                    </figure>
                  )}

                  {project.updates && project.updates.length > 0 && (
                    <div>
                      <p className="mb-2 text-sm font-bold">{t('after')}</p>
                      <ul className="space-y-1 text-sm">
                        {project.updates.slice(0, 4).map((u) => (
                          <li key={u._key ?? u.date + u.text} className="flex gap-3">
                            <span className="w-20 shrink-0 text-accent">{formatMonth(u.date, locale)}</span>
                            <span>{u.text}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <Link href={`/${locale}/work/${project.slug}`} className="text-link mt-auto self-start">
                    {t('viewProject')}
                  </Link>
                </div>

                <div className="relative aspect-[16/10] border-t border-line lg:col-span-7 lg:border-l lg:border-t-0">
                  <ProjectCover project={project} sizes="(max-width: 1024px) 100vw, 58vw" />
                </div>
              </article>
            </li>
          )
        })}
      </ol>

      {unmatchedReviews.length > 0 && (
        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:mt-28">
          {unmatchedReviews.map((review) => (
            <figure key={review.author} className="border-l-2 border-ink pl-4">
              <blockquote className="text-lg leading-snug">“{review.quote}”</blockquote>
              <figcaption className="mt-2 text-sm text-muted">
                {review.author === review.company ? review.author : `${review.author}, ${review.company}`}. {t('reviewSource')}
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      <Link href={`/${locale}/work`} className="text-link mt-14 inline-block text-lg">
        {t('viewAll')}
      </Link>
    </section>
  )
}
