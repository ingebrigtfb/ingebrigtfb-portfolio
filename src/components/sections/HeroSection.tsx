'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

/** Live local time in Bergen. Renders a placeholder until mounted to avoid hydration mismatch. */
function BergenClock() {
  const [time, setTime] = useState<string | null>(null)
  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat('nb-NO', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Oslo' }).format(new Date())
    setTime(format())
    const id = setInterval(() => setTime(format()), 15_000)
    return () => clearInterval(id)
  }, [])
  return <span className="tabular-nums">{time ?? '--:--'}</span>
}

export default function HeroSection() {
  const t = useTranslations('hero')
  const locale = useLocale()
  const sectionRef = useRef<HTMLElement>(null)
  const nameRef = useRef<HTMLDivElement>(null)
  const portraitRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.from('[data-char]', { yPercent: 115, duration: 1.3, stagger: 0.045 }, 0.1)
        .from('[data-last]', { yPercent: 120, duration: 1.2 }, 0.45)
        .from(portraitRef.current, { yPercent: 25, opacity: 0, duration: 1.6 }, 0.35)
        .from('[data-fade]', { opacity: 0, y: 20, duration: 1, stagger: 0.08 }, 0.7)

      // Scroll parallax: name drifts up faster than the portrait
      gsap.to(nameRef.current, {
        yPercent: -35,
        ease: 'none',
        scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to(portraitRef.current, {
        yPercent: -8,
        scale: 1.04,
        ease: 'none',
        scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex flex-col overflow-hidden bg-[#FAFAFA] pt-24 lg:min-h-[100svh] lg:pt-28"
    >
      {/* Soft accent glow behind the portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-20%] left-1/2 h-[70vh] w-[70vh] -translate-x-1/2 rounded-full bg-blue-500/20 blur-[120px]"
      />

      {/* ---------- Meta row ---------- */}
      <div className="container relative z-20 mx-auto flex flex-wrap items-center justify-between gap-3 px-6 text-xs uppercase tracking-[0.2em] text-gray-500 lg:px-8">
        <span data-fade>
          [ {t('role')} — <span className="text-gray-950">{t('company')}</span> ]
        </span>
        <span data-fade className="hidden md:inline">
          {t('location')} · <BergenClock />
        </span>
        <span
          data-fade
          className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white/60 px-3 py-1.5 normal-case tracking-normal text-gray-700 backdrop-blur"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          {t('available')}
        </span>
      </div>

      {/* ---------- Name ---------- */}
      <div ref={nameRef} className="container relative z-0 mx-auto mt-8 px-6 lg:mt-6 lg:px-8">
        <h1 className="select-none text-gray-950">
          <span className="sr-only">
            {t('firstName')} {t('lastName')}
          </span>
          <span
            aria-hidden="true"
            className="-mb-[0.2em] -ml-[0.05em] flex overflow-hidden pb-[0.2em] text-[21vw] font-semibold leading-[0.82] tracking-[-0.065em] lg:text-[20.6vw] 2xl:text-[19.5vw]"
          >
            {t('firstName')
              .split('')
              .map((ch, i) => (
                <span key={i} data-char className="inline-block">
                  {ch}
                </span>
              ))}
          </span>
          <span aria-hidden="true" className="relative z-[1] flex justify-end overflow-hidden pb-[0.12em]">
            <span
              data-last
              className="inline-block font-serif text-[11vw] italic leading-[0.9] tracking-[-0.03em] text-blue-600 lg:text-[8.5vw]"
            >
              {t('lastName')}
            </span>
          </span>
        </h1>
      </div>

      {/* ---------- Portrait (cutout, layered over the name) ---------- */}
      <div className="pointer-events-none relative z-10 mx-auto -mt-[8vw] aspect-square w-[88vw] max-w-[480px] lg:absolute lg:bottom-0 lg:left-1/2 lg:mt-0 lg:h-[72svh] lg:w-auto lg:max-w-none lg:-translate-x-[44%]">
        <div ref={portraitRef} className="relative h-full w-full origin-bottom">
          <Image
            src="/ingebrigt3.png"
            alt={t('portraitAlt')}
            fill
            priority
            sizes="(max-width: 1024px) 66vh, 74vh"
            className="object-contain object-bottom grayscale contrast-[1.05]"
          />
        </div>
      </div>

      {/* ---------- Bottom row ---------- */}
      <div className="container relative z-20 mx-auto -mt-px grid gap-8 border-t border-gray-200 bg-[#FAFAFA] px-6 pb-10 pt-8 lg:mt-auto lg:border-0 lg:bg-transparent lg:pt-0 lg:grid-cols-12 lg:items-end lg:px-8 lg:pb-10">
        <p data-fade className="max-w-[21rem] text-xl leading-snug text-gray-950 lg:col-span-4 lg:text-[1.65rem] lg:leading-[1.2]">
          {t('statement')}{' '}
          <span className="font-serif italic text-blue-600">{t('statementAccent')}</span>
        </p>

        <div className="flex flex-col gap-6 lg:col-span-4 lg:col-start-9 lg:items-end">
          <div data-fade className="flex items-center gap-3 rounded-2xl bg-white/70 px-4 py-3 backdrop-blur lg:text-right">
            <span className="font-serif text-4xl italic leading-none text-gray-950">{t('proofValue')}</span>
            <span className="flex flex-col text-sm leading-tight text-gray-600">
              <span aria-hidden="true" className="tracking-[0.15em] text-amber-500">
                ★★★★★
              </span>
              {t('proofLabel')}
            </span>
          </div>

          <div data-fade className="flex flex-wrap gap-3">
            <Link
              href={`/${locale}#contact`}
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-gray-950 py-4 pl-7 pr-4 text-base font-medium text-white"
            >
              <span className="absolute inset-0 translate-y-full bg-blue-600 transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] group-hover:translate-y-0" />
              <span className="relative">{t('primaryCta')}</span>
              <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-950 transition-transform duration-500 group-hover:-rotate-45">
                →
              </span>
            </Link>
            <Link
              href={`/${locale}/work`}
              className="inline-flex items-center rounded-full border border-gray-300 bg-white/60 px-7 py-4 text-base font-medium text-gray-950 backdrop-blur transition-colors duration-300 hover:border-gray-950"
            >
              {t('secondaryCta')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
