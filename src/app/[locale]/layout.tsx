import type { Metadata } from "next"
import { Inter, Instrument_Serif } from "next/font/google"
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server'
import { languageAlternates, siteUrl } from '@/lib/site'
import { notFound } from 'next/navigation'
import { locales } from '@/i18n/config'
import ConditionalNavigation from '@/components/ConditionalNavigation'
import "../globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif" })

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'meta' })
  return {
    metadataBase: new URL(siteUrl),
    title: t('title'),
    description: t('description'),
    alternates: { canonical: `${siteUrl}/${locale}`, languages: languageAlternates() },
    openGraph: {
      title: t('title'),
      description: t('description'),
      url: `${siteUrl}/${locale}`,
      siteName: 'Ingebrigt Furnes Bøe',
      locale: locale === 'no' ? 'nb_NO' : 'en_US',
      type: 'website',
      images: [{ url: '/ingebrigt2.png' }],
    },
  }
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  // Validate that the incoming `locale` parameter is valid
  if (!locales.includes(locale as (typeof locales)[number])) {
    notFound()
  }

  setRequestLocale(locale)

  // Get messages for the locale
  const messages = await getMessages({ locale })

  return (
    <html lang={locale === 'no' ? 'nb' : locale}>
      <body className={`${inter.className} ${inter.variable} ${serif.variable} antialiased`}>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <ConditionalNavigation />
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  )
} 