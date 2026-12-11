import Image from 'next/image'
import { Project, projectImageSrc } from '@/lib/sanity'

// Deep, saturated tones for generated covers (projects without a screenshot)
const PALETTE = [
  ['#1e3a8a', '#3b82f6'],
  ['#134e4a', '#14b8a6'],
  ['#4c1d95', '#a78bfa'],
  ['#7c2d12', '#fb923c'],
  ['#1f2937', '#9ca3af'],
  ['#831843', '#f472b6'],
]

function hash(input: string) {
  let h = 0
  for (let i = 0; i < input.length; i++) h = (h * 31 + input.charCodeAt(i)) | 0
  return Math.abs(h)
}

/** A project's screenshot, or a generated typographic cover when it has none. */
export default function ProjectCover({
  project,
  sizes,
  priority = false,
  className = '',
}: {
  project: Project
  sizes: string
  priority?: boolean
  className?: string
}) {
  const src = projectImageSrc(project)

  if (src) {
    return (
      <Image
        src={src}
        alt={project.image?.alt || project.title}
        fill
        priority={priority}
        sizes={sizes}
        className={`object-cover object-top ${className}`}
      />
    )
  }

  const [from, to] = PALETTE[hash(project.title) % PALETTE.length]
  const initials = project.title
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()

  return (
    <div
      role="img"
      aria-label={project.title}
      className={`absolute inset-0 flex items-end justify-between p-[6%] text-white overflow-hidden ${className}`}
      style={{ background: `radial-gradient(120% 120% at 100% 0%, ${to} 0%, ${from} 55%, #0a0a0a 100%)` }}
    >
      <span className="absolute -right-[4%] -top-[18%] font-serif italic leading-none text-white/15 text-[18cqw] select-none">
        {initials}
      </span>
      <span className="relative font-semibold tracking-tight text-[6cqw] leading-tight max-w-[80%]">{project.title}</span>
      <span className="relative text-[3cqw] uppercase tracking-[0.2em] text-white/70">{project.category}</span>
    </div>
  )
}
