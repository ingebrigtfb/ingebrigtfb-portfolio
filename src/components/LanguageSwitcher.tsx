'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLocale, useTranslations } from 'next-intl'

/** A single link to the same page in the other language, labelled in that language. */
export default function LanguageSwitcher() {
  const t = useTranslations('language')
  const locale = useLocale()
  const pathname = usePathname() || `/${locale}`
  const other = locale === 'no' ? 'en' : 'no'
  const href = pathname.replace(/^\/(no|en)(?=\/|$)/, `/${other}`)

  return (
    <Link href={href} hrefLang={other === 'no' ? 'nb' : 'en'} className="hover:underline hover:decoration-accent hover:decoration-2 hover:underline-offset-[6px]">
      {other === 'no' ? t('norwegian') : t('english')}
    </Link>
  )
}
