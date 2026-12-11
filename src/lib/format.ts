/** "mai 2025" / "May 2025" from an ISO date string. */
export function formatMonth(iso: string | undefined, locale: string): string | null {
  if (!iso) return null
  const date = new Date(`${iso}T12:00:00Z`)
  if (Number.isNaN(date.getTime())) return null
  return new Intl.DateTimeFormat(locale === 'no' ? 'nb-NO' : 'en-GB', { month: 'short', year: 'numeric' }).format(date)
}

export type Review = { match: string; quote: string; author: string; company: string }

/** Reviews are matched to projects by a substring of the project title. */
export function reviewFor(title: string, reviews: Review[]): Review | undefined {
  return reviews.find((r) => title.toLowerCase().includes(r.match.toLowerCase()))
}
