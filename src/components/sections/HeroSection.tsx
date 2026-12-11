'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CONTACT_EMAIL } from '@/lib/contact'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

function Letters({ word }: { word: string }) {
  return (
    <>
      {word.split('').map((ch, i) => (
        <span key={i} data-char className="inline-block">
          {ch === ' ' ? '\u00A0' : ch}
        </span>
      ))}
    </>
  )
}

export default function HeroSection() {
  const t = useTranslations('hero')
  const sectionRef = useRef<HTMLElement>(null)
  const nameRef = useRef<HTMLDivElement>(null)
  const portraitRef = useRef<HTMLDivElement>(null)

  const [first, ...rest] = t('name').split(' ')
  const last = rest.join(' ')

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'expo.out' } })
        .from('[data-char]', { yPercent: 110, duration: 1.2, stagger: 0.035 }, 0.1)
        .from(portraitRef.current, { yPercent: 20, opacity: 0, duration: 1.4 }, 0.3)
        .from('[data-fade]', { opacity: 0, y: 16, duration: 0.9, stagger: 0.08 }, 0.7)

      const scroll = { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: true }
      gsap.to(nameRef.current, { yPercent: -25, ease: 'none', scrollTrigger: scroll })
      gsap.to(portraitRef.current, { yPercent: -6, ease: 'none', scrollTrigger: { ...scroll } })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="hero" className="relative flex flex-col overflow-hidden pt-24 lg:min-h-[100svh] lg:pt-28">
      {/* Name: two heavy lines spanning the page */}
      <div ref={nameRef} className="container relative z-0 mx-auto px-6 lg:px-8">
        <h1 className="select-none font-extrabold leading-[0.8] tracking-[-0.065em]">
          {/* The visible letters are the heading text; the hidden space keeps "Ingebrigt Furnes Bøe" readable for crawlers */}
          <span className="-ml-[0.05em] flex overflow-hidden pb-[0.12em] text-[16.5vw] lg:text-[18vw]">
            <Letters word={first} />
          </span>
          <span className="sr-only"> </span>
          <span className="-mt-[0.1em] flex justify-end overflow-hidden pb-[0.14em] text-[13.2vw] lg:text-[14.5vw]">
            <Letters word={last} />
          </span>
        </h1>
      </div>

      {/* Cutout portrait layered over the name */}
      <div className="pointer-events-none relative z-10 mx-auto -mt-[10vw] aspect-square w-[86vw] max-w-[460px] lg:absolute lg:bottom-0 lg:left-1/2 lg:mt-0 lg:h-[70svh] lg:w-auto lg:max-w-none lg:-translate-x-[60%]">
        <div ref={portraitRef} className="relative h-full w-full">
          <Image
            src="/ingebrigt3.png"
            alt={t('portraitAlt')}
            fill
            priority
            sizes="(max-width: 1024px) 86vw, 70vh"
            className="object-contain object-bottom"
          />
        </div>
      </div>

      {/* Sentence + action */}
      <div className="container relative z-20 mx-auto -mt-px flex flex-col gap-8 border-t border-line bg-ground px-6 py-10 lg:mt-auto lg:flex-row lg:items-end lg:justify-between lg:border-0 lg:bg-transparent lg:pb-12 lg:pt-0">
        <p data-fade className="max-w-md text-2xl font-medium leading-snug lg:max-w-sm lg:text-[1.75rem]">
          {t('line')}
        </p>
        <a
          data-fade
          href={`mailto:${CONTACT_EMAIL}`}
          className="group inline-flex items-center gap-4 self-start rounded-full bg-accent py-4 pl-7 pr-5 text-lg font-bold text-ink transition-transform duration-300 hover:-translate-y-0.5 lg:self-auto"
        >
          {t('cta')}
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </a>
      </div>
    </section>
  )
}
