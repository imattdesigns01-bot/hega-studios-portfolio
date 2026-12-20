import { Play } from 'lucide-react'

export function FilmPlaceholder({ label = 'Film coming soon' }: { label?: string }) {
  return (
    <div className="service-film-placeholder">
      <span className="service-film-icon" aria-hidden="true"><Play size={24} fill="currentColor" /></span>
      <span>{label}</span>
    </div>
  )
}
