import Image from 'next/image'
import { Project, projectImageSrc } from '@/lib/sanity'

/** A project's screenshot, or a plain neutral panel with its name when there is none. */
export default function ProjectCover({
  project,
  sizes,
  priority = false,
}: {
  project: Project
  sizes: string
  priority?: boolean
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
        className="object-cover object-top"
      />
    )
  }
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-line/60 p-6 text-center text-muted">
      {project.title}
    </div>
  )
}
