import { getAllProjects } from '@/lib/sanity-queries'
import { siteUrl } from '@/lib/site'
import { CONTACT_EMAIL, SOCIAL_LINKS } from '@/lib/contact'

export const revalidate = 3600

/** llms.txt (llmstxt.org): a plain summary of the site for AI assistants and answer engines. */
export async function GET() {
  const projects = await getAllProjects('no')
  const projectLines = projects
    .map((p) => {
      const meta = [p.location, p.launched?.slice(0, 4), p.nordcode ? 'with Nordcode AS' : null].filter(Boolean).join(', ')
      const summary = (p.challenge || p.description || '').replace(/\s+/g, ' ').trim()
      return `- [${p.title}](${siteUrl}/en/work/${p.slug})${meta ? ` (${meta})` : ''}: ${summary}`
    })
    .join('\n')

  const body = `# Ingebrigt Furnes Bøe

> Developer, co-founder and chairman of Nordcode AS, a small team in Bergen, Norway. Builds websites, apps and systems for businesses, mostly with Next.js, React, TypeScript and Sanity, and keeps working with clients after launch (fixes, changes, further development). Studied frontend development at Noroff Fagskole.

The site is available in Norwegian (default) and English. Clients have reviewed the work 5/5 on Google, consistently mentioning the follow-up ("oppfølging") after launch.

## Pages
- [Home (Norwegian)](${siteUrl}/no): overview, selected work, about and contact
- [Home (English)](${siteUrl}/en)
- [All projects](${siteUrl}/en/work)

## Projects
${projectLines}

## Contact
- Email: ${CONTACT_EMAIL}
- Company: [Nordcode AS](https://www.nordcode.no)
${SOCIAL_LINKS.map((l) => `- ${l.label}: ${l.href}`).join('\n')}
`

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
