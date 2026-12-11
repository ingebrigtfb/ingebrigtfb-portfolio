'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { CONTACT_EMAIL } from '@/lib/contact'

const PROJECT_TYPES = ['website', 'cms', 'app', 'followup', 'other'] as const
type ProjectType = (typeof PROJECT_TYPES)[number]
type Status = { state: 'idle' | 'sending' | 'success' | 'error'; error?: string }

const fieldClass =
  'mt-2 w-full rounded-lg border border-line bg-white px-4 py-3 text-base transition-colors focus:border-ink focus:outline-none'

export default function ContactSection() {
  const t = useTranslations('contact')
  const [form, setForm] = useState({ name: '', email: '', message: '', company: '' })
  const [projectType, setProjectType] = useState<ProjectType>('website')
  const [status, setStatus] = useState<Status>({ state: 'idle' })
  const [copied, setCopied] = useState(false)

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
    <section id="contact" className="container mx-auto scroll-mt-16 border-t border-line px-6 py-20 lg:px-8 lg:py-28">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="text-[clamp(2rem,4.5vw,3.75rem)] font-bold leading-[1.05] tracking-[-0.025em]">{t('heading')}</h2>
          <p className="mt-6 text-lg text-muted">{t('body')}</p>
          <p className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-lg">
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-link break-all">
              {CONTACT_EMAIL}
            </a>
            <button type="button" onClick={copyEmail} className="text-sm text-muted hover:text-ink" aria-live="polite">
              {copied ? t('copied') : t('copy')}
            </button>
          </p>
        </div>

        <form onSubmit={submit} noValidate className="relative lg:col-span-6 lg:col-start-7">
          {status.state === 'success' ? (
            <p role="status" className="text-2xl leading-snug">
              {t('form.success')}
            </p>
          ) : (
            <div className="flex flex-col gap-6">
              <fieldset>
                <legend className="text-sm font-bold">{t('form.projectType')}</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {PROJECT_TYPES.map((type) => {
                    const active = projectType === type
                    return (
                      <label
                        key={type}
                        className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent ${
                          active ? 'border-ink bg-ink text-ground' : 'border-line bg-white hover:border-ink'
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

              <div className="grid gap-6 sm:grid-cols-2">
                <label className="text-sm font-bold">
                  {t('form.name')}
                  <input name="name" type="text" autoComplete="name" value={form.name} onChange={update} className={fieldClass} required />
                </label>
                <label className="text-sm font-bold">
                  {t('form.email')}
                  <input name="email" type="email" autoComplete="email" value={form.email} onChange={update} className={fieldClass} required />
                </label>
              </div>

              <label className="text-sm font-bold">
                {t('form.message')}
                <textarea name="message" rows={5} value={form.message} onChange={update} className={`${fieldClass} resize-y`} required />
              </label>

              {/* Honeypot: hidden from people, tempting for bots */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label>
                  Company
                  <input name="company" type="text" tabIndex={-1} autoComplete="off" value={form.company} onChange={update} />
                </label>
              </div>

              <div className="flex flex-wrap items-center gap-6">
                <button
                  type="submit"
                  disabled={status.state === 'sending'}
                  className="rounded-full bg-ink px-8 py-3 font-bold text-ground transition-colors hover:bg-accent disabled:cursor-wait disabled:opacity-60"
                >
                  {status.state === 'sending' ? t('form.sending') : t('form.send')}
                </button>
                <p role="alert" className="text-sm text-accent">
                  {status.state === 'error' ? status.error : ''}
                </p>
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  )
}
