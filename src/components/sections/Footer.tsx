import { useTranslations } from 'next-intl'
import { SOCIAL_LINKS } from '@/lib/contact'

export default function Footer() {
  const t = useTranslations('footer')

  return (
    <footer className="bg-ink text-sm text-ground/60">
      <div className="container mx-auto flex flex-col gap-3 px-6 py-8 sm:flex-row sm:items-center sm:justify-between lg:px-8">
      <p>
        © {new Date().getFullYear()} {t('copyright')}
      </p>
      <ul className="flex gap-6">
        {SOCIAL_LINKS.map((link) => (
          <li key={link.label}>
            <a href={link.href} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      </div>
    </footer>
  )
}
