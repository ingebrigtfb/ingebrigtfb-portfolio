'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Project } from '@/lib/sanity'
import ProjectCover from './ProjectCover'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

type Filter = { key: string; label: string; match: (p: Project) => boolean }

const pad = (n: number) => String(n).padStart(2, '0')

export default function WorkIndex({ projects }: { projects: Project[] }) {
  const t = useTranslations('work')
  const locale = useLocale()

  const rootRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLOListElement>(null)
  const previewRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState<number | null>(null)
  const [filterKey, setFilterKey] = useState('all')

  // Filters: all, Nordcode, then each category present in the data
  const filters: Filter[] = useMemo(() => {
    const categories = [...new Set(projects.map((p) => p.category).filter(Boolean))]
    return [
      { key: 'all', label: t('filterAll'), match: () => true },
      { key: 'nordcode', label: t('filterNordcode'), match: (p: Project) => p.nordcode },
      ...categories.map((c) => ({ key: c, label: c, match: (p: Project) => p.category === c })),
    ]
  }, [projects, t])

  const currentFilter = filters.find((f) => f.key === filterKey) ?? filters[0]
  const visible = projects.filter(currentFilter.match)
  const technologies = [...new Set(projects.flatMap((p) => p.technologies))]

  // Intro: heading letters rise out of a mask, meta fades in
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.from('[data-char]', { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: 0.05, delay: 0.1 })
      gsap.from('[data-intro]', { opacity: 0, y: 16, duration: 0.8, ease: 'power3.out', stagger: 0.08, delay: 0.45 })
    }, rootRef)
    return () => ctx.revert()
  }, [])

  // Rows animate in on load and whenever the filter changes
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !listRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-row]',
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.05, clearProps: 'opacity,transform' }
      )
    }, listRef)
    return () => ctx.revert()
  }, [filterKey])

  // Floating preview follows the cursor (fine pointers only)
  useEffect(() => {
    const el = previewRef.current
    if (!el || !window.matchMedia('(pointer: fine)').matches) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const xTo = gsap.quickTo(el, 'x', { duration: reduce ? 0 : 0.6, ease: 'power3' })
    const yTo = gsap.quickTo(el, 'y', { duration: reduce ? 0 : 0.6, ease: 'power3' })
    let lastX = -1
    let lastY = -1
    const onMove = (e: PointerEvent) => {
      lastX = e.clientX
      lastY = e.clientY
      xTo(lastX)
      yTo(lastY)
    }
    // Wheel scrolling moves rows under a still cursor without pointer events: re-detect
    const onScroll = () => {
      if (lastX < 0) return
      const row = document.elementFromPoint(lastX, lastY)?.closest<HTMLElement>('[data-row]')
      setActive(row ? Number(row.dataset.index) : null)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <div ref={rootRef}>
      {/* ---------- Header ---------- */}
      <header className="container mx-auto px-6 lg:px-8 pt-32 lg:pt-40">
        <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-gray-500 mb-6" data-intro>
          <span>[ {t('indexLabel')} ]</span>
          <span className="hidden sm:inline">{t('hoverHint')}</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <h1 className="relative font-semibold tracking-[-0.06em] leading-[0.8] text-gray-950 text-[26vw] lg:text-[19vw] -ml-[0.04em]">
            <span className="sr-only">{t('indexTitle')}</span>
            <span aria-hidden="true" className="inline-flex overflow-hidden pb-[0.06em]">
              {t('indexTitleWord').split('').map((ch, i) => (
                <span key={i} data-char className="inline-block">
                  {ch}
                </span>
              ))}
            </span>
            <sup
              aria-hidden="true"
              className="absolute top-[0.12em] font-serif italic font-normal tracking-normal text-[0.16em] text-blue-600"
              data-intro
            >
              ({pad(projects.length)})
            </sup>
          </h1>

          <p className="lg:max-w-sm lg:pb-[2vw] font-serif italic text-2xl lg:text-4xl leading-[1.1] text-gray-950" data-intro>
            {t('indexDescription')}
          </p>
        </div>

        <div className="mt-10 lg:mt-14 flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 pb-8">
          <span className="text-xs uppercase tracking-[0.2em] text-gray-500" data-intro>
            {pad(visible.length)} / {pad(projects.length)}
          </span>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter" data-intro>
            {filters.map((f) => {
              const count = projects.filter(f.match).length
              const isActive = f.key === currentFilter.key
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFilterKey(f.key)}
                  aria-pressed={isActive}
                  className={`group/chip inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-all duration-300 ${
                    isActive
                      ? 'bg-gray-950 border-gray-950 text-white'
                      : 'border-gray-300 text-gray-700 hover:border-gray-950 hover:text-gray-950'
                  }`}
                >
                  {f.label}
                  <span className={`tabular-nums text-xs ${isActive ? 'text-white/60' : 'text-gray-400'}`}>{pad(count)}</span>
                </button>
              )
            })}
          </div>
        </div>
      </header>

      {/* ---------- Project list ---------- */}
      <section className="container mx-auto px-6 lg:px-8" onPointerLeave={() => setActive(null)}>
        <ol ref={listRef} className="group/list">
          {visible.map((project, i) => {
            const projectIndex = projects.indexOf(project)
            return (
              <li
                key={project._id}
                data-row
                data-index={projectIndex}
                className="border-b border-gray-200 transition-opacity duration-500 lg:group-hover/list:opacity-30 lg:hover:!opacity-100"
                onPointerEnter={() => setActive(projectIndex)}
              >
                <Link
                  href={`/${locale}/work/${project.slug}`}
                  onFocus={() => setActive(projectIndex)}
                  onBlur={() => setActive(null)}
                  className="group/row grid grid-cols-12 gap-x-4 gap-y-4 items-center py-8 lg:py-10 focus-visible:outline-offset-8"
                >
                  {/* Mobile thumbnail */}
                  <div className="col-span-12 lg:hidden relative aspect-[16/10] rounded-2xl overflow-hidden bg-gray-100 [container-type:inline-size]">
                    <ProjectCover project={project} sizes="100vw" />
                  </div>

                  <span className="col-span-2 lg:col-span-1 self-start lg:self-center pt-2 lg:pt-0 font-mono text-xs text-gray-400 tabular-nums">
                    {pad(i + 1)}
                  </span>

                  {/* Title: sans rolls up into serif italic on hover */}
                  <h2 className="col-span-10 lg:col-span-7 text-[clamp(2rem,5.2vw,5rem)] leading-[0.95] tracking-[-0.04em] font-semibold text-gray-950">
                    <span className="relative block overflow-hidden pb-[0.14em] -mb-[0.14em]">
                      <span className="block transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] lg:group-hover/row:-translate-y-[40%] lg:group-hover/row:opacity-0">
                        {project.title}
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 hidden lg:block translate-y-[40%] opacity-0 font-serif italic font-normal tracking-[-0.02em] text-blue-600 transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] group-hover/row:translate-y-0 group-hover/row:opacity-100"
                      >
                        {project.title}
                      </span>
                    </span>
                  </h2>

                  <div className="col-span-10 col-start-3 lg:col-start-auto lg:col-span-3 flex flex-col gap-1.5 text-sm">
                    <span className="flex items-center gap-2 text-gray-950">
                      {project.category}
                      {project.nordcode && (
                        <span className="text-[10px] uppercase tracking-[0.15em] text-blue-600 border border-blue-600/30 rounded-full px-2 py-0.5">
                          Nordcode
                        </span>
                      )}
                    </span>
                    <span className="text-gray-500 truncate">{project.technologies.slice(0, 4).join(' / ')}</span>
                  </div>

                  <span className="hidden lg:flex col-span-1 justify-end">
                    <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-gray-300 overflow-hidden transition-colors duration-500 group-hover/row:border-gray-950">
                      <span className="absolute inset-0 scale-0 rounded-full bg-gray-950 transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] group-hover/row:scale-100" />
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        className="relative h-5 w-5 text-gray-950 transition-all duration-500 group-hover/row:-rotate-45 group-hover/row:text-white"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.75}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
                      </svg>
                    </span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ol>
      </section>

      {/* ---------- Floating cursor preview (desktop) ---------- */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-40 hidden lg:block"
      >
        <div
          className={`-translate-x-1/2 -translate-y-1/2 w-[min(32vw,460px)] aspect-[16/10] rounded-2xl overflow-hidden shadow-2xl shadow-black/25 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] ${
            active === null ? 'opacity-0 scale-75 rotate-[-4deg]' : 'opacity-100 scale-100 rotate-0'
          }`}
        >
          {/* Reel: all covers stacked vertically; slides to the active one */}
          <div
            className="h-full transition-transform duration-700 ease-[cubic-bezier(0.7,0,0.2,1)]"
            style={{ transform: `translateY(-${(active ?? 0) * 100}%)` }}
          >
            {projects.map((p) => (
              <div key={p._id} className="relative h-full w-full bg-gray-900 [container-type:inline-size]">
                <ProjectCover project={p} sizes="460px" priority />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ---------- Tech marquee ---------- */}
      <div className="mt-24 lg:mt-32 border-y border-gray-200 py-6 overflow-hidden" aria-hidden="true">
        <div className="flex w-max animate-marquee motion-reduce:animate-none">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center">
              {technologies.map((tech) => (
                <span key={`${dup}-${tech}`} className="flex items-center text-3xl lg:text-5xl font-semibold tracking-[-0.03em] text-gray-950 whitespace-nowrap">
                  <span className="px-6 lg:px-10">{tech}</span>
                  <span className="font-serif italic font-normal text-blue-600">✳</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ---------- CTA ---------- */}
      <section className="container mx-auto px-6 lg:px-8 py-24 lg:py-32">
        <Link
          href={`/${locale}#contact`}
          className="group relative block overflow-hidden rounded-[2rem] bg-gray-950 px-8 py-16 lg:px-16 lg:py-24 text-white"
        >
          <span
            aria-hidden="true"
            className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-blue-600/40 blur-3xl transition-transform duration-1000 group-hover:scale-150"
          />
          <span className="relative block text-xs uppercase tracking-[0.2em] text-white/50 mb-6">[ Nordcode AS ]</span>
          <span className="relative flex flex-wrap items-end justify-between gap-8">
            <span className="text-[clamp(2.5rem,7vw,6.5rem)] leading-[0.9] tracking-[-0.05em] font-semibold max-w-4xl">
              {t('ctaTitle')}
            </span>
            <span className="inline-flex items-center gap-3 rounded-full bg-white text-gray-950 px-7 py-4 text-base font-medium transition-transform duration-500 group-hover:-translate-y-1">
              {t('ctaButton')}
              <span aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1">→</span>
            </span>
          </span>
        </Link>
      </section>
    </div>
  )
}
