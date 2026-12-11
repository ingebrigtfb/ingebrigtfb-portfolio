'use client'

import { useEffect, useRef, useState } from 'react'
import { useTranslations } from 'next-intl'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import BergenClock from '@/components/ui/BergenClock'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export const CONTACT_EMAIL = 'ingebrigtfurnesboe@gmail.com'

export const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/ingebrigtfb' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ingebrigt-furnes-b%C3%B8e-5a86582a8/' },
  { label: 'Instagram', href: 'https://www.instagram.com/ingebrigt.fb/' },
]

const PROJECT_TYPES = ['website', 'cms', 'app', 'followup', 'other'] as const
type ProjectType = (typeof PROJECT_TYPES)[number]

type Status = { state: 'idle' | 'sending' | 'success' | 'error'; error?: string }

const inputClass =
  'peer w-full border-0 border-b border-gray-300 bg-transparent px-0 pb-3 pt-7 text-lg text-gray-950 placeholder-transparent transition-colors focus:border-gray-950 focus:outline-none focus:ring-0'
const labelClass =
  'pointer-events-none absolute left-0 top-7 text-lg text-gray-400 transition-all duration-300 peer-focus:top-0 peer-focus:text-xs peer-focus:uppercase peer-focus:tracking-[0.2em] peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-[0.2em]'

export default function ContactSection() {
  const t = useTranslations('contact')
  const sectionRef = useRef<HTMLElement>(null)
  const [form, setForm] = useState({ name: '', email: '', message: '', company: '' })
  const [projectType, setProjectType] = useState<ProjectType>('website')
  const [status, setStatus] = useState<Status>({ state: 'idle' })
  const [copied, setCopied] = useState(false)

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

  const update = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
    if (status.state === 'error') setStatus({ state: 'idle' })
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`
    }
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ state: 'error', error: t('form.error.required') })
      return
    }
    setStatus({ state: 'sending' })
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, projectType }),
      })
      if (res.ok) {
        setStatus({ state: 'success' })
        setForm({ name: '', email: '', message: '', company: '' })
        return
      }
      const data = await res.json().catch(() => ({}))
      const key = ['required', 'invalid', 'server'].includes(data.error) ? data.error : 'server'
      setStatus({ state: 'error', error: t(`form.error.${key}`) })
    } catch {
      setStatus({ state: 'error', error: t('form.error.network') })
    }
  }

  return (
    <section ref={sectionRef} id="contact" className="relative overflow-hidden bg-[#FAFAFA] py-24 lg:py-40">
      <div className="container mx-auto px-6 lg:px-8">
        {/* ---------- Label ---------- */}
        <div className="mb-10 flex items-center justify-between border-b border-gray-200 pb-6 text-xs uppercase tracking-[0.2em] text-gray-500 lg:mb-16">
          <span>[ {t('label')} ]</span>
          <span className="inline-flex items-center gap-2 normal-case tracking-normal text-gray-700">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Bergen · <BergenClock />
          </span>
        </div>

        {/* ---------- Heading ---------- */}
        <h2
          data-heading
          className="mb-16 text-[clamp(3rem,9.5vw,10rem)] font-semibold leading-[0.88] tracking-[-0.06em] text-gray-950 lg:mb-24"
        >
          <span className="block overflow-hidden pb-[0.06em]">
            <span data-heading-line className="block">
              {t('headingA')}
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.14em]">
            <span data-heading-line className="block font-serif font-normal italic tracking-[-0.02em] text-blue-600">
              {t('headingB')}
            </span>
          </span>
        </h2>

        <div className="grid gap-16 lg:grid-cols-12">
          {/* ---------- Direct contact ---------- */}
          <aside data-rise className="flex flex-col gap-12 lg:col-span-4">
            <p className="text-lg leading-relaxed text-gray-600">{t('intro')}</p>

            <div>
              <p className="mb-3 text-xs uppercase tracking-[0.2em] text-gray-500">{t('emailLabel')}</p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="break-all text-xl font-medium text-gray-950 underline decoration-gray-300 underline-offset-[6px] transition-colors hover:decoration-gray-950 lg:text-2xl"
                >
                  {CONTACT_EMAIL}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="rounded-full border border-gray-300 px-3 py-1 text-xs font-medium text-gray-700 transition-colors hover:border-gray-950 hover:text-gray-950"
                  aria-live="polite"
                >
                  {copied ? `✓ ${t('copied')}` : t('copy')}
                </button>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-8">
              <p className="mb-2 text-xs uppercase tracking-[0.2em] text-gray-500">{t('locationLabel')}</p>
              <p className="text-gray-950">{t('locationValue')}</p>
            </div>

            <div>
              <p className="mb-3 text-xs uppercase tracking-[0.2em] text-gray-500">{t('socialLabel')}</p>
              <ul className="flex flex-wrap gap-x-6 gap-y-2">
                {SOCIAL_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 text-gray-950"
                    >
                      <span className="link-underline">{link.label}</span>
                      <span aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* ---------- Brief form ---------- */}
          <form
            data-rise
            onSubmit={submit}
            noValidate
            className="relative rounded-[2rem] border border-gray-200 bg-white p-6 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.25)] sm:p-10 lg:col-span-7 lg:col-start-6 lg:p-12"
          >
            {status.state === 'success' ? (
              <div className="flex min-h-[420px] flex-col items-start justify-center gap-6">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-2xl text-white" aria-hidden="true">
                  ✓
                </span>
                <p className="font-serif text-3xl italic leading-snug text-gray-950 lg:text-4xl" role="status">
                  {t('form.success')}
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-10">
                <fieldset>
                  <legend className="mb-4 text-xs uppercase tracking-[0.2em] text-gray-500">{t('form.projectType')}</legend>
                  <div className="flex flex-wrap gap-2">
                    {PROJECT_TYPES.map((type) => {
                      const active = projectType === type
                      return (
                        <label
                          key={type}
                          className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition-all duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-blue-500 ${
                            active
                              ? 'border-gray-950 bg-gray-950 text-white'
                              : 'border-gray-300 text-gray-700 hover:border-gray-950 hover:text-gray-950'
                          }`}
                        >
                          <input
                            type="radio"
                            name="projectType"
                            value={type}
                            checked={active}
                            onChange={() => setProjectType(type)}
                            className="sr-only"
                          />
                          {t(`form.types.${type}`)}
                        </label>
                      )
                    })}
                  </div>
                </fieldset>

                <div className="grid gap-10 sm:grid-cols-2">
                  <div className="relative">
                    <input id="contact-name" name="name" type="text" autoComplete="name" placeholder=" " value={form.name} onChange={update} className={inputClass} required />
                    <label htmlFor="contact-name" className={labelClass}>
                      {t('form.name')}
                    </label>
                  </div>
                  <div className="relative">
                    <input id="contact-email" name="email" type="email" autoComplete="email" placeholder=" " value={form.email} onChange={update} className={inputClass} required />
                    <label htmlFor="contact-email" className={labelClass}>
                      {t('form.email')}
                    </label>
                  </div>
                </div>

                <div className="relative">
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder=" "
                    value={form.message}
                    onChange={update}
                    className={`${inputClass} resize-none`}
                    required
                  />
                  <label htmlFor="contact-message" className={labelClass}>
                    {t('form.message')}
                  </label>
                  <p className="mt-2 text-sm text-gray-400">{t('form.messagePlaceholder')}</p>
                </div>

                {/* Honeypot: hidden from people, tempting for bots */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                  <label htmlFor="contact-company">Company</label>
                  <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" value={form.company} onChange={update} />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-6">
                  <p role="alert" className="min-h-[1.5rem] text-sm text-red-600">
                    {status.state === 'error' ? status.error : ''}
                  </p>
                  <button
                    type="submit"
                    disabled={status.state === 'sending'}
                    className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-gray-950 py-4 pl-7 pr-4 text-base font-medium text-white disabled:cursor-wait disabled:opacity-70"
                  >
                    <span className="absolute inset-0 translate-y-full bg-blue-600 transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] group-hover:translate-y-0" />
                    <span className="relative">{status.state === 'sending' ? t('form.sending') : t('form.send')}</span>
                    <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-950 transition-transform duration-500 group-hover:-rotate-45">
                      →
                    </span>
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
