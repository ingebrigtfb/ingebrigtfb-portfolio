'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import LanguageSwitcher from './LanguageSwitcher'

export default function Navigation() {
  const t = useTranslations('nav')
  const locale = useLocale()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: t('work'), href: `/${locale}#work` },
    { label: t('about'), href: `/${locale}#about` },
    { label: t('contact'), href: `/${locale}#contact` },
  ]

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-ground transition-[border-color] duration-300 ${
        scrolled ? 'border-b border-line' : 'border-b border-transparent'
      }`}
    >
      <nav className="container mx-auto flex h-16 items-center justify-between gap-6 px-6 text-sm lg:px-8" aria-label="Main">
        <Link href={`/${locale}`} className="font-bold hover:text-accent">
          Ingebrigt Furnes Bøe
        </Link>
        <ul className="flex items-center gap-5 sm:gap-8">
          {links.map((link) => (
            <li key={link.href} className="hidden sm:block">
              <a href={link.href} className="hover:text-accent">
                {link.label}
              </a>
            </li>
          ))}
          <li className="sm:hidden">
            <a href={`/${locale}#contact`} className="hover:text-accent">
              {t('contact')}
            </a>
          </li>
          <li className="text-muted">
            <LanguageSwitcher />
          </li>
        </ul>
      </nav>
    </header>
  )
}
