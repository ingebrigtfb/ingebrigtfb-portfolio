'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function AboutSection() {
  const t = useTranslations('about')
  const paragraphs = t.raw('body') as string[]
  const sectionRef = useRef<HTMLElement>(null)
  const photoRef = useRef<HTMLDivElement>(null)

  // The photo drifts slower than the page, so the card slides up over it
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        photoRef.current,
        { yPercent: -8 },
        { yPercent: 8, ease: 'none', scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom top', scrub: true } }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="about" className="relative scroll-mt-16 pb-24 lg:pb-36">
      <div className="relative h-[70svh] overflow-hidden lg:h-[92svh]">
        <div ref={photoRef} className="absolute inset-x-0 -inset-y-[10%]">
          <Image
            src="/ingebrigt1.JPG"
            alt={t('photoAlt')}
            fill
            sizes="100vw"
            className="object-cover object-[50%_22%]"
          />
        </div>
      </div>

      <div className="container relative z-10 mx-auto -mt-28 px-6 lg:-mt-[34svh] lg:px-8">
        <div className="max-w-2xl rounded-3xl bg-ground p-8 sm:p-10 lg:ml-auto lg:p-14">
          <h2 className="text-[clamp(2.5rem,5vw,4.5rem)] font-extrabold leading-[0.95] tracking-[-0.045em]">{t('heading')}</h2>
          <div className="mt-8 space-y-5 text-xl leading-relaxed">
            {paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
