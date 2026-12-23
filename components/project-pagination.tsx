import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'

type ProjectLink = {
  href: string
  label: string
}

export function ProjectPagination({ previous, next }: {
  previous?: ProjectLink
  next?: ProjectLink
}) {
  return (
    <nav className="project-pagination" aria-label="Project navigation">
      {previous ? (
        <Link className="talk-link project-pagination-link" href={previous.href} aria-label={`Previous project: ${previous.label}`}>
          <ArrowLeft aria-hidden="true" size={20} /> Prev
        </Link>
      ) : (
        <span className="talk-link project-pagination-link project-pagination-link--disabled" aria-disabled="true"><ArrowLeft aria-hidden="true" size={20} /> Prev</span>
      )}
      {next ? (
        <Link className="talk-link project-pagination-link" href={next.href} aria-label={`Next project: ${next.label}`}>
          Next <ArrowRight aria-hidden="true" size={20} />
        </Link>
      ) : (
        <span className="talk-link project-pagination-link project-pagination-link--disabled" aria-disabled="true">Next <ArrowRight aria-hidden="true" size={20} /></span>
      )}
    </nav>
  )
}
