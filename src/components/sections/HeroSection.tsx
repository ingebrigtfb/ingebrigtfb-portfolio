import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { CONTACT_EMAIL } from '@/lib/contact'

export default function HeroSection() {
  const t = useTranslations('hero')

  return (
    <section id="hero" className="container mx-auto px-6 pb-20 pt-32 lg:px-8 lg:pb-28 lg:pt-44">
      <div className="grid items-end gap-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <h1 className="text-[clamp(2.75rem,7.5vw,7rem)] font-bold leading-[0.95] tracking-[-0.035em]">{t('name')}</h1>
          <p className="mt-8 max-w-2xl text-2xl leading-snug lg:text-[2rem]">{t('line')}</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-link mt-10 inline-block text-lg">
            {t('cta')}
          </a>
        </div>
        <div className="relative mx-auto aspect-square w-56 sm:w-64 lg:col-span-3 lg:col-start-10 lg:mx-0 lg:w-full">
          <Image
            src="/ingebrigt3.png"
            alt={t('portraitAlt')}
            fill
            priority
            sizes="(max-width: 1024px) 16rem, 25vw"
            className="object-contain object-bottom"
          />
        </div>
      </div>
    </section>
  )
}
