import { ImageResponse } from 'next/og'

export const alt = 'Ingebrigt Furnes Bøe'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const LINES: Record<string, string> = {
  no: 'Nettsider, apper og systemer for bedrifter. Bergen.',
  en: 'Websites, apps and systems for businesses. Bergen, Norway.',
}

/** Schibsted Grotesk from Google Fonts as TTF (ImageResponse can't read woff2); falls back to the default font. */
async function loadFont(weight: number, text: string): Promise<ArrayBuffer | null> {
  try {
    const css = await (
      await fetch(`https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@${weight}&text=${encodeURIComponent(text)}`)
    ).text()
    const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1]
    return url ? await (await fetch(url)).arrayBuffer() : null
  } catch {
    return null
  }
}

export default async function OpenGraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const line = LINES[locale] ?? LINES.no
  const [bold, regular] = await Promise.all([loadFont(800, 'IngebrigtFurnesBøe'), loadFont(500, line)])

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#F4F3EF', padding: 72, color: '#121212' }}>
        <div style={{ display: 'flex', flexDirection: 'column', fontFamily: 'Display', fontWeight: 800, letterSpacing: '-0.05em', lineHeight: 0.9 }}>
          <span style={{ fontSize: 168 }}>Ingebrigt</span>
          <span style={{ fontSize: 168 }}>Furnes Bøe</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontFamily: 'Body', fontSize: 34, fontWeight: 500 }}>{line}</span>
          <span style={{ width: 96, height: 96, borderRadius: 999, background: '#FF5B1A' }} />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        ...(bold ? [{ name: 'Display', data: bold, weight: 800 as const, style: 'normal' as const }] : []),
        ...(regular ? [{ name: 'Body', data: regular, weight: 500 as const, style: 'normal' as const }] : []),
      ],
    }
  )
}
