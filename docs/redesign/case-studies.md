# Case study inventory

Source: https://www.nordcode.no/prosjekter (7 projects, collected 2026-12-11), cross-checked against the Sanity `project` documents.

## Gap analysis

| Project | On nordcode.no | In Sanity | Notes |
|---|---|---|---|
| Work Work AS | ✅ rich text | ❌ missing | Strongest story (feel of the venue, filterable drink menu). Feature candidate |
| Greenland Arctic Xplorers | ✅ rich text | ❌ missing | First international client (Nuuk). Feature candidate |
| Wolff Design AS | ✅ | ❌ missing | Next.js + Sanity, which matches the positioning |
| Munkvoldhovden hytteområde | ✅ one-liner | ✅ (`nordcode: false`?) | Needs a real write-up |
| Olav Solberg AS | ✅ short | ✅ | WordPress |
| Rævedilter Bar | ✅ short | ✅ | Sanity CMS |
| Fotspor Film | ✅ short | ✅ | WordPress |
| ~~better math~~ | ❌ | ✅ featured | **Remove**: not in use. Delete it in Sanity Studio |
| Nordcode admin | ❌ | ✅ | Website URL is malformed: `https:www.nordcode.no` |
| Fjell og Gravelag, LMSO | ❌ | ✅ | WordPress |
| Matboksen, Project exam 2025, Semester project 2024 | ❌ | ✅ | School projects. Move them to the archive index only |

**Data bug:** every Sanity project has `language: null` and only Norwegian descriptions. That is why the English page shows Norwegian text.

## My role and results (from Ingebrigt, 2026-12-11)

- **Role on all Nordcode projects:** co-founder, developer and chairman of Nordcode AS.
- **Result theme:** we save clients time and simplify the process for them. Nordcode handles design, build and follow-up, so the client deals with one team.
- **Proof:** 5/5 Google reviews (screenshot, 2026-12-11). Use them as testimonials and link to the Google profile:

| Client | Original (NO) | EN |
|---|---|---|
| Catharina Wolff, Wolff Design | "Så utrolig fornøyd med både service og nettsiden – anbefales på det varmeste 🤩" | "So incredibly happy with both the service and the website – warmly recommended." |
| Fotspor Film | "Vi er veldig fornøyd med utforming og oppfølging av vår nettside." (rest truncated in screenshot) | "We're very happy with the design and follow-up of our website." |
| Work-Work Team | "Svært fornøyd med nettside og kontinuerlig oppfølging." | "Very happy with the website and the ongoing follow-up." |

The recurring word is **oppfølging (follow-up)**. Build the "Result" lines and the Services section around it: launch plus continuous follow-up.

Still nice to have later: a Lighthouse score per site. I can measure these myself.

## Drafted featured case studies (EN, from the Nordcode copy, no invented metrics)

### 1. Work Work AS — Trondheim
- **Link:** https://www.work-work.no/
- **Challenge:** A games bar (shuffleboard, pinball, darts, tabletop games) whose website felt nothing like walking in the door.
- **Approach:** Recreate the venue's atmosphere online, then make the drinks menu genuinely useful. Guests can filter by flavour and drink type to find what they want.
- **Delivered:** Design, development and photography (Nordcode).
- **Stack:** Next.js, React, Tailwind, Firebase, Resend
- **Result:** One team for design, development and photos, plus ongoing follow-up.
- **Quote:** "Very happy with the website and the ongoing follow-up." (Work-Work Team, 5/5 on Google)

### 2. Greenland Arctic Xplorers — Nuuk, Greenland
- **Link:** https://www.greenlandarcticxplorers.com/
- **Challenge:** A 100% Greenlandic-owned tour operator needed to tell its story and sell tours, cabin rentals and arctic adventures to an international audience.
- **Approach:** A bespoke, image-led site built around the photography and the people behind the company, with carefully crafted animations and a strong focus on performance across desktop and mobile.
- **Significance:** Nordcode's first project outside Norway.
- **Stack:** Next.js, React, Tailwind CSS
- **Result:** A fast, story-led site that reaches an international audience. _(Lighthouse score to be added)_

### 3. Wolff Design AS — Bergen
- **Link:** https://www.wolffdesign.no/
- **Challenge:** An interior design firm offering everything from design advice to turnkey contracting needed to come across as a complete, one-stop provider.
- **Approach:**
  - Separate service overviews for private and commercial clients
  - A project gallery, team presentation and direct contact
  - Editable in Sanity
- **Stack:** Next.js, Tailwind CSS, Sanity, TypeScript
- **Result:** The client edits content in Sanity without needing a developer.
- **Quote:** "So incredibly happy with both the service and the website – warmly recommended." (Catharina Wolff, 5/5 on Google)

### 4. Munkvoldhovden hytteområde — Oppdal
- **Link:** https://www.munkvoldhovden.no/
- **Challenge / approach:** A new website for selling cabin plots. _Needs a write-up (plot availability? enquiry flow?)_
- **Stack:** Next.js, TypeScript, Tailwind, Sanity CMS, Figma

### Archive index (one line each)
- **Olav Solberg AS:** full redesign, WordPress
- **Rævedilter Bar:** historic bar, JS + Sanity
- **Fotspor Film:** Bergen production company (TV2, NRK, SVT), WordPress. Quote: "We're very happy with the design and follow-up of our website."
- **Fjell og Gravelag:** WordPress
- **LMSO:** WordPress
- **Nordcode admin:** internal file/customer admin
- **Matboksen:** school project
- **Project exam 2025:** school project
- **Semester project 2024:** school project
