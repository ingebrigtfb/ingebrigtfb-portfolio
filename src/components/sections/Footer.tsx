'use client'

import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { CONTACT_EMAIL, SOCIAL_LINKS } from './ContactSection'

export default function Footer() {
  const t = useTranslations('footer')
  const nav = useTranslations('nav')
  const locale = useLocale()

  const sitemap = [
    { label: nav('about'), href: `/${locale}#about` },
    { label: nav('work'), href: `/${locale}/work` },
    { label: nav('services'), href: `/${locale}#services` },
    { label: nav('contact'), href: `/${locale}#contact` },
  ]

  const linkClass = 'group inline-flex items-center gap-1 text-white/80 transition-colors hover:text-white'

  return (
    <footer className="relative overflow-hidden bg-gray-950 text-white">
      <div className="container mx-auto px-6 pt-20 lg:px-8 lg:pt-28">
        {/* CTA */}
        <div className="flex flex-col gap-8 border-b border-white/10 pb-16 lg:flex-row lg:items-end lg:justify-between lg:pb-20">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.2em] text-white/40">{t('cta')}</p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="group inline-block break-all text-[clamp(1.75rem,4.5vw,4rem)] font-medium leading-none tracking-[-0.04em]"
            >
              <span className="bg-gradient-to-r from-white to-white bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 group-hover:bg-[length:100%_2px]">
                {CONTACT_EMAIL}
              </span>
            </a>
          </div>
          <Link
            href={`/${locale}#contact`}
            className="group relative inline-flex items-center gap-3 self-start overflow-hidden rounded-full bg-white py-4 pl-7 pr-4 text-base font-medium text-gray-950 lg:self-auto"
          >
            <span className="absolute inset-0 translate-y-full bg-blue-500 transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] group-hover:translate-y-0" />
            <span className="relative transition-colors duration-500 group-hover:text-white">{t('ctaLink')}</span>
            <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gray-950 text-white transition-transform duration-500 group-hover:-rotate-45">
              →
            </span>
          </Link>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 gap-10 py-16 md:grid-cols-4">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.2em] text-white/40">{t('sitemap')}</p>
            <ul className="space-y-2">
              {sitemap.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.2em] text-white/40">{t('social')}</p>
            <ul className="space-y-2">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {link.label}
                    <span aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.2em] text-white/40">{t('company')}</p>
            <ul className="space-y-2">
              <li>
                <a href="https://www.nordcode.no" target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Nordcode AS
                  <span aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    ↗
                  </span>
                </a>
              </li>
              <li className="text-white/50">Bergen, Norway</li>
            </ul>
          </div>
          <div className="flex md:justify-end">
            <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }} className={`${linkClass} h-fit`}>
              {t('backToTop')}
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5">
                ↑
              </span>
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-2 border-t border-white/10 py-6 text-sm text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Ingebrigt Furnes Bøe. {t('copyright')}
          </p>
          <p>{t('builtWith')}</p>
        </div>
      </div>

      {/* Giant wordmark, cropped by the bottom edge */}
      <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden">
        <p className="-mb-[0.22em] whitespace-nowrap text-center text-[21vw] font-semibold leading-none tracking-[-0.065em] text-white/[0.06]">
          Ingebrigt
        </p>
      </div>
    </footer>
  )
}
