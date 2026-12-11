import Image from 'next/image'
import { useTranslations } from 'next-intl'

export default function AboutSection() {
  const t = useTranslations('about')
  const paragraphs = t.raw('body') as string[]

  return (
    <section id="about" className="container mx-auto scroll-mt-16 border-t border-line px-6 py-20 lg:px-8 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl lg:col-span-5">
          <Image
            src="/ingebrigt1.JPG"
            alt={t('photoAlt')}
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover object-[50%_15%]"
          />
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <h2 className="text-[clamp(2rem,4.5vw,3.75rem)] font-bold leading-[1.05] tracking-[-0.025em]">{t('heading')}</h2>
          <div className="mt-8 space-y-5 text-xl leading-relaxed">
            {paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
