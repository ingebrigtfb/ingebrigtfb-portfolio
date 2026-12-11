'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

type Photo = { src: string; alt: string; caption: string }

// Per-photo framing, in the same order as about.photos in the messages
const FRAMING = [
  { aspect: 'aspect-[3/4]', position: 'object-[50%_40%]' }, // backyard ultra
  { aspect: 'aspect-[3/4]', position: 'object-[50%_50%]' }, // presenting
  { aspect: 'aspect-[3/4]', position: 'object-[50%_55%]' }, // ironman finish
  { aspect: 'aspect-[4/5]', position: 'object-[50%_22%]' }, // trout fishing
]

function PhotoFigure({ photo, index }: { photo: Photo; index: number }) {
  const framing = FRAMING[index] ?? FRAMING[0]
  return (
    <figure>
      <div className={`relative overflow-hidden rounded-2xl bg-line ${framing.aspect}`}>
        <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 1024px) 50vw, 30vw" className={`object-cover ${framing.position}`} />
      </div>
      <figcaption className="mt-3 text-sm font-medium text-muted">{photo.caption}</figcaption>
    </figure>
  )
}

export default function AboutSection() {
  const t = useTranslations('about')
  const paragraphs = t.raw('body') as string[]
  const photos = t.raw('photos') as Photo[]
  const sectionRef = useRef<HTMLElement>(null)

  // The two photo columns drift at different speeds while the text stays put
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      const scroll = { trigger: sectionRef.current, start: 'top bottom', end: 'bottom top', scrub: true }
      gsap.fromTo('[data-col="a"]', { y: 40 }, { y: -40, ease: 'none', scrollTrigger: scroll })
      gsap.fromTo('[data-col="b"]', { y: 120 }, { y: -120, ease: 'none', scrollTrigger: { ...scroll } })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const left = photos.filter((_, i) => i % 2 === 0)
  const right = photos.filter((_, i) => i % 2 === 1)

  return (
    <section ref={sectionRef} id="about" className="container mx-auto scroll-mt-16 px-6 py-24 lg:px-8 lg:py-36">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <h2 className="text-[clamp(2.5rem,5vw,4.5rem)] font-extrabold leading-[0.95] tracking-[-0.045em]">{t('heading')}</h2>
            <div className="mt-8 space-y-5 text-xl leading-relaxed">
              {paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:col-span-7">
          <div data-col="a" className="flex flex-col gap-6 sm:gap-10">
            {left.map((photo) => (
              <PhotoFigure key={photo.src} photo={photo} index={photos.indexOf(photo)} />
            ))}
          </div>
          <div data-col="b" className="flex flex-col gap-6 pt-16 sm:gap-10 lg:pt-32">
            {right.map((photo) => (
              <PhotoFigure key={photo.src} photo={photo} index={photos.indexOf(photo)} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
