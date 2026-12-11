'use client'

import { useEffect, useRef } from 'react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { TechnicalExpertise, About } from '@/lib/sanity'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface AboutSectionProps {
  aboutContent: About | null
  technicalExpertise: TechnicalExpertise[]
}

const CATEGORY_ORDER = ['frontend', 'backend', 'tools']

/** Splits text into word spans so the statement can be revealed word by word on scroll. */
function Words({ text, className = '' }: { text: string; className?: string }) {
  return (
    <>
      {text.split(' ').map((word, i) => (
        <span key={i} data-word className={`inline-block ${className}`}>
          {word}&nbsp;
        </span>
      ))}
    </>
  )
}

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

export default function AboutSection({ aboutContent, technicalExpertise }: AboutSectionProps) {
  const t = useTranslations('about')
  const sectionRef = useRef<HTMLElement>(null)
  const statementRef = useRef<HTMLParagraphElement>(null)
  const photoRef = useRef<HTMLDivElement>(null)

  const stats = (aboutContent?.statistics ?? []).map((s) => ({ value: s.value.trim(), label: capitalize(s.label.trim()) }))
  const toolbox = [...technicalExpertise].sort(
    (a, b) => CATEGORY_ORDER.indexOf(a.category) - CATEGORY_ORDER.indexOf(b.category)
  )
  const roles = t.raw('roles') as string[]

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      // Statement: words light up as you scroll through it
      gsap.fromTo(
        '[data-word]',
        { opacity: 0.12 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.1,
          scrollTrigger: { trigger: statementRef.current, start: 'top 80%', end: 'bottom 45%', scrub: true },
        }
      )

      // Photo: unmasks upward, image counter-scrolls inside the frame
      gsap.fromTo(
        photoRef.current,
        { clipPath: 'inset(100% 0% 0% 0% round 1.5rem)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 1.5rem)',
          duration: 1.4,
          ease: 'expo.out',
          scrollTrigger: { trigger: photoRef.current, start: 'top 85%', once: true },
        }
      )
      gsap.fromTo(
        '[data-photo-img]',
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: { trigger: photoRef.current, start: 'top bottom', end: 'bottom top', scrub: true },
        }
      )

      // Everything else: simple rise
      gsap.utils.toArray<HTMLElement>('[data-rise]').forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 40,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="about" className="relative overflow-hidden bg-gray-950 py-24 text-white lg:py-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 h-[60vh] w-[60vh] rounded-full bg-blue-600/20 blur-[140px]"
      />

      <div className="container relative mx-auto px-6 lg:px-8">
        {/* ---------- Label ---------- */}
        <div className="mb-10 flex items-center justify-between border-b border-white/10 pb-6 text-xs uppercase tracking-[0.2em] text-white/50 lg:mb-16">
          <span>[ 01 — {t('label')} ]</span>
          <span>Ingebrigt Furnes Bøe</span>
        </div>

        {/* ---------- Statement ---------- */}
        <h2 className="sr-only">{t('label')}</h2>
        <p
          ref={statementRef}
          className="max-w-6xl text-[clamp(1.9rem,4.4vw,4.6rem)] font-medium leading-[1.05] tracking-[-0.035em]"
        >
          <Words text={t('statementLead')} />
          <Words text={t('statementAccent')} className="font-serif font-normal italic tracking-[-0.01em] text-blue-400" />
          <Words text={t('statementTail')} />
        </p>

        {/* ---------- Photo + bio ---------- */}
        <div className="mt-20 grid gap-12 lg:mt-32 lg:grid-cols-12 lg:gap-16">
          <figure className="lg:col-span-5">
            <div ref={photoRef} className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-white/5">
              <div data-photo-img className="absolute inset-[-8%]">
                <Image
                  src="/ingebrigt1.JPG"
                  alt={t('photoAlt')}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-[50%_12%]"
                />
              </div>
            </div>
            <figcaption className="mt-4 font-serif text-lg italic text-white/60">{t('photoCaption')}</figcaption>
          </figure>

          <div className="flex flex-col gap-14 lg:col-span-6 lg:col-start-7 lg:pt-6">
            <div data-rise className="space-y-6 text-lg leading-relaxed text-white/70 lg:text-xl">
              <p>{aboutContent?.description1 || t('description1')}</p>
              <p>{aboutContent?.description2 || t('description2')}</p>
            </div>

            <dl data-rise className="grid gap-8 border-t border-white/10 pt-8 sm:grid-cols-2">
              <div>
                <dt className="mb-3 text-xs uppercase tracking-[0.2em] text-white/40">{t('rolesLabel')}</dt>
                {roles.map((role) => (
                  <dd key={role} className="text-white">
                    {role}
                  </dd>
                ))}
              </div>
              <div>
                <dt className="mb-3 text-xs uppercase tracking-[0.2em] text-white/40">{t('educationLabel')}</dt>
                <dd className="text-white">{t('education')}</dd>
              </div>
            </dl>

            {/* Numbers (editable in Sanity) */}
            {stats.length > 0 && (
              <div data-rise>
                <p className="mb-6 text-xs uppercase tracking-[0.2em] text-white/40">{t('numbersLabel')}</p>
                <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10">
                  {stats.map((stat) => (
                    <div key={stat.label} className="flex flex-col-reverse gap-2 bg-gray-950 p-6">
                      <dt className="text-sm text-white/60">{stat.label}</dt>
                      <dd className="font-serif text-6xl italic leading-none lg:text-7xl">{stat.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>
        </div>

        {/* ---------- Toolbox ---------- */}
        {toolbox.length > 0 && (
          <div className="mt-24 lg:mt-36">
            <p className="mb-6 text-xs uppercase tracking-[0.2em] text-white/40">[ {t('toolboxLabel')} ]</p>
            <ul>
              {toolbox.map((group) => (
                <li
                  key={group._id}
                  data-rise
                  className="grid gap-3 border-t border-white/10 py-8 last:border-b lg:grid-cols-12 lg:items-baseline"
                >
                  <span className="text-sm uppercase tracking-[0.2em] text-white/40 lg:col-span-2">
                    {t.has(`categories.${group.category}`) ? t(`categories.${group.category}`) : capitalize(group.category)}
                  </span>
                  <span className="text-[clamp(1.6rem,3.4vw,3.2rem)] font-medium leading-tight tracking-[-0.03em] lg:col-span-10">
                    {group.skills.map((skill, i) => (
                      <span key={skill}>
                        <span className="transition-colors duration-300 hover:text-blue-400">{skill.trim()}</span>
                        {i < group.skills.length - 1 && (
                          <span aria-hidden="true" className="mx-3 font-serif font-normal italic text-white/25">
                            /
                          </span>
                        )}
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}
