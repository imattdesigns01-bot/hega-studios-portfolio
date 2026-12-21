'use client'

import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

export function LoopingVideo({ src, poster, label, defer = false }: {
  src: string
  poster: string
  label: string
  defer?: boolean
}) {
  const video = useRef<HTMLVideoElement>(null)
  const [active, setActive] = useState(!defer)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const player = video.current
    if (!defer || !player) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setActive(true)
        observer.disconnect()
      }
    }, { rootMargin: '200px' })
    observer.observe(player)
    return () => observer.disconnect()
  }, [defer])

  useEffect(() => {
    const player = video.current
    if (!player || !active) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncMotion = () => {
      if (motion.matches) player.pause()
      else void player.play().catch(() => setPlaying(false))
    }
    syncMotion()
    motion.addEventListener('change', syncMotion)
    return () => motion.removeEventListener('change', syncMotion)
  }, [active])

  function togglePlayback() {
    const player = video.current
    if (!player) return
    if (player.paused) void player.play().catch(() => setPlaying(false))
    else player.pause()
  }

  return (
    <>
      <video
        ref={video}
        src={active ? src : undefined}
        poster={poster}
        muted
        loop
        playsInline
        preload={defer ? 'none' : 'auto'}
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      />
      {active && !failed && (
        <button className="showreel-toggle" type="button" onClick={togglePlayback} aria-label={`${playing ? 'Pause' : 'Play'} ${label}`}>
          {playing ? <Pause size={18} /> : <Play size={18} />}
        </button>
      )}
    </>
  )
}

export function Showreel() {
  return (
    <section className="showreel" aria-label="Studio showreel">
      <LoopingVideo src="/videos/reel-new1.mp4" poster="/images/showreel-slide.jpg" label="Hega Studios showreel" />
    </section>
  )
}
