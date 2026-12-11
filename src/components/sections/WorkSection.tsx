'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Project, projectImageAspect } from '@/lib/sanity'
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
          // Only shrink once the next card is actually sliding over; never dim the card being read
          scale: 0.95,
          ease: 'none',
          scrollTrigger: { trigger: next, start: 'top 65%', end: 'top 15%', scrub: true },
        })
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <section ref={sectionRef} id="work" className="scroll-mt-16 bg-ink py-24 text-ground lg:py-36">
      <div className="container mx-auto px-6 lg:px-8">
        <h2 className="max-w-5xl text-[clamp(2.5rem,6.2vw,6rem)] font-extrabold leading-[0.95] tracking-[-0.045em]">
          {t('heading')}
        </h2>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-ground/60">{t('intro')}</p>

        <ol className="mt-16 flex flex-col gap-6 lg:mt-24 lg:gap-[10vh]">
          {shown.map((project, i) => {
            const review = reviewFor(project.title, reviews)
            const launched = formatMonth(project.launched, locale)
            const meta = [project.location, launched && `${t('launched')} ${launched}`].filter(Boolean).join(' · ')
            return (
              <li key={project._id} data-card className="lg:sticky" style={{ top: `calc(5rem + ${i * 1.25}rem)` }}>
                <article
                  data-card-inner
                  className="group grid origin-top overflow-hidden rounded-3xl bg-[#1E1E1E] ring-1 ring-white/10 lg:grid-cols-12"
                >
                  <div className="flex flex-col gap-6 p-7 lg:col-span-5 lg:p-11">
                    <div>
                      <h3 className="text-[clamp(2rem,3.4vw,3.25rem)] font-extrabold leading-[0.95] tracking-[-0.035em]">
                        <Link href={`/${locale}/work/${project.slug}`} className="transition-colors hover:text-accent">
                          {project.title}
                        </Link>
                      </h3>
                      {meta && <p className="mt-3 text-ground/60">{meta}</p>}
                    </div>

                    <p className="line-clamp-4 text-lg leading-relaxed text-ground/80">{project.challenge || project.description}</p>

                    {review && (
                      <figure className="border-l-4 border-accent pl-4">
                        <blockquote className="text-lg font-medium leading-snug">“{review.quote}”</blockquote>
                        <figcaption className="mt-2 text-sm text-ground/60">
                          {review.author}, {t('reviewSource')}
                        </figcaption>
                      </figure>
                    )}

                    {project.updates && project.updates.length > 0 && (
                      <div>
                        <p className="mb-2 font-bold text-accent">{t('after')}</p>
                        <ul className="space-y-1.5 text-sm">
                          {project.updates.slice(0, 4).map((u) => (
                            <li key={u._key ?? u.date + u.text} className="flex gap-3">
                              <span className="w-20 shrink-0 text-ground/50">{formatMonth(u.date, locale)}</span>
                              <span>{u.text}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <Link
                      href={`/${locale}/work/${project.slug}`}
                      className="mt-auto inline-flex items-center gap-3 self-start font-bold"
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-ink transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                      {t('viewProject')}
                    </Link>
                  </div>

                  {/* Framed at the screenshot's own aspect ratio, so the site is never cropped */}
                  <div
                    className="relative overflow-hidden lg:col-span-7 lg:m-3 lg:ml-0 lg:self-center lg:rounded-2xl"
                    style={{ aspectRatio: projectImageAspect(project) }}
                  >
                    <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                      <ProjectCover project={project} sizes="(max-width: 1024px) 100vw, 58vw" />
                    </div>
                  </div>
                </article>
              </li>
            )
          })}
        </ol>

        {unmatchedReviews.length > 0 && (
          <div className="mt-24 grid gap-10 md:grid-cols-3 lg:mt-32">
            {unmatchedReviews.map((review) => (
              <figure key={review.author} className="border-l-4 border-accent pl-5">
                <blockquote className="text-xl font-medium leading-snug lg:text-2xl">“{review.quote}”</blockquote>
                <figcaption className="mt-3 text-sm text-ground/60">
                  {review.author === review.company ? review.author : `${review.author}, ${review.company}`}. {t('reviewSource')}
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        <Link href={`/${locale}/work`} className="text-link mt-16 inline-block text-lg font-bold">
          {t('viewAll')}
        </Link>
      </div>
    </section>
  )
}
