'use client'

import { useEffect, useRef, useState } from 'react'
import { useTranslations } from 'next-intl'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

type Service = {
  key: string
  title: string
  description: string
  points: string[]
  highlight?: boolean
}

type Review = { quote: string; author: string; company: string }

export default function ServicesSection() {
  const t = useTranslations('services')
  const sectionRef = useRef<HTMLElement>(null)
  const services = t.raw('items') as Service[]
  const reviews = t.raw('reviews') as Review[]
  const [open, setOpen] = useState<string>(services[0]?.key ?? '')

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      gsap.from('[data-heading-line]', {
        yPercent: 110,
        duration: 1.2,
        ease: 'expo.out',
        stagger: 0.1,
        scrollTrigger: { trigger: '[data-heading]', start: 'top 85%', once: true },
      })
      gsap.utils.toArray<HTMLElement>('[data-rise]').forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 40,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="services" className="relative overflow-hidden bg-gray-950 py-24 text-white lg:py-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-[70vh] w-[70vh] rounded-full bg-blue-600/15 blur-[140px]"
      />

      <div className="container relative mx-auto px-6 lg:px-8">
        {/* ---------- Label ---------- */}
        <div className="mb-10 flex items-center justify-between border-b border-white/10 pb-6 text-xs uppercase tracking-[0.2em] text-white/50 lg:mb-16">
          <span>[ {t('label')} ]</span>
          <span>Nordcode AS</span>
        </div>

        {/* ---------- Heading ---------- */}
        <div className="mb-16 grid gap-10 lg:mb-24 lg:grid-cols-12 lg:items-end">
          <h2
            data-heading
            className="text-[clamp(2.75rem,7vw,7.5rem)] font-semibold leading-[0.92] tracking-[-0.055em] lg:col-span-8"
          >
            <span className="block overflow-hidden pb-[0.06em]">
              <span data-heading-line className="block">
                {t('headingA')}
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.14em]">
              <span
                data-heading-line
                className="block font-serif font-normal italic tracking-[-0.02em] text-blue-400"
              >
                {t('headingB')}
              </span>
            </span>
          </h2>
          <p data-rise className="text-lg leading-relaxed text-white/60 lg:col-span-4 lg:pb-4">
            {t('intro')}
          </p>
        </div>

        {/* ---------- Services (accordion) ---------- */}
        <ul className="border-t border-white/10">
          {services.map((service) => {
            const isOpen = open === service.key
            const panelId = `service-${service.key}`
            return (
              <li key={service.key} data-rise className="border-b border-white/10">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? '' : service.key)}
                    className="group flex w-full items-center justify-between gap-6 py-8 text-left lg:py-10"
                  >
                    <span
                      className={`flex items-center gap-4 text-[clamp(1.9rem,4.2vw,4rem)] font-medium leading-none tracking-[-0.04em] transition-colors duration-500 ${
                        isOpen ? 'text-white' : 'text-white/40 group-hover:text-white/70'
                      }`}
                    >
                      {service.title}
                      {service.highlight && (
                        <span className="hidden rounded-full border border-blue-400/40 px-3 py-1 text-xs font-normal uppercase tracking-[0.15em] text-blue-300 sm:inline">
                          {t('difference')}
                        </span>
                      )}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${
                        isOpen ? 'rotate-45 border-blue-400 bg-blue-500 text-white' : 'border-white/20 text-white/60'
                      }`}
                    >
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.75}>
                        <path strokeLinecap="round" d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </button>
                </h3>

                {/* Grid-rows trick animates height without measuring */}
                <div
                  id={panelId}
                  role="region"
                  className={`grid transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(0.7,0,0.2,1)] ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="grid gap-8 pb-10 lg:grid-cols-12 lg:pb-14">
                      <p
                        className={`text-xl leading-relaxed lg:col-span-6 lg:text-2xl ${
                          service.highlight ? 'font-serif italic text-blue-300' : 'text-white/70'
                        }`}
                      >
                        {service.description}
                      </p>
                      <div className="lg:col-span-5 lg:col-start-8">
                        <p className="mb-4 text-xs uppercase tracking-[0.2em] text-white/40">{t('includes')}</p>
                        <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
                          {service.points.map((point) => (
                            <li key={point} className="flex items-center gap-3 text-white/80">
                              <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>

        {/* ---------- Reviews ---------- */}
        <div className="mt-24 lg:mt-36">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">[ {t('reviewsLabel')} ]</p>
            <p className="flex items-center gap-3 text-sm text-white/60">
              <span aria-hidden="true" className="tracking-[0.15em] text-amber-400">
                ★★★★★
              </span>
              5/5 · Google
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {reviews.map((review) => (
              <figure
                key={review.author}
                data-rise
                className="flex flex-col justify-between gap-10 rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition-colors duration-500 hover:border-white/25 hover:bg-white/[0.06]"
              >
                <blockquote className="font-serif text-2xl italic leading-snug text-white lg:text-[1.75rem]">
                  “{review.quote}”
                </blockquote>
                <figcaption className="flex items-end justify-between gap-4 text-sm">
                  <span>
                    <span className="block text-white">{review.author}</span>
                    {review.company !== review.author && <span className="block text-white/50">{review.company}</span>}
                  </span>
                  <span className="text-xs uppercase tracking-[0.15em] text-white/40">{t('reviewsSource')}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
