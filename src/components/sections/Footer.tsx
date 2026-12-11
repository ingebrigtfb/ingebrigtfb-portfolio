import { useTranslations } from 'next-intl'
import { SOCIAL_LINKS } from '@/lib/contact'

export default function Footer() {
  const t = useTranslations('footer')

  return (
    <footer className="container mx-auto flex flex-col gap-3 border-t border-line px-6 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between lg:px-8">
      <p>
        © {new Date().getFullYear()} {t('copyright')}
      </p>
      <ul className="flex gap-6">
        {SOCIAL_LINKS.map((link) => (
          <li key={link.label}>
            <a href={link.href} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  )
}
