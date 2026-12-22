import Link from 'next/link'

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
          ← Prev
        </Link>
      ) : (
        <span className="talk-link project-pagination-link project-pagination-link--disabled" aria-disabled="true">← Prev</span>
      )}
      {next ? (
        <Link className="talk-link project-pagination-link" href={next.href} aria-label={`Next project: ${next.label}`}>
          Next →
        </Link>
      ) : (
        <span className="talk-link project-pagination-link project-pagination-link--disabled" aria-disabled="true">Next →</span>
      )}
    </nav>
  )
}
