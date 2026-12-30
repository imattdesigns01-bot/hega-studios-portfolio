'use client'

import { useEffect, useRef, useState } from 'react'
import { Pause, Play, Volume2, VolumeX } from 'lucide-react'

const heroReelSrc = process.env.NODE_ENV === 'development'
  ? '/videos/hero-reel-local.mp4'
  : 'https://wwvcalymfer9lot8.public.blob.vercel-storage.com/Hero%20Reel-New.mp4'

export function LoopingVideo({ src, poster, label, defer = false, soundControl = false, closingTitle }: {
  src: string
  poster: string
  label: string
  defer?: boolean
  soundControl?: boolean
  closingTitle?: string
}) {
  const video = useRef<HTMLVideoElement>(null)
  const userPaused = useRef(false)
  const [active, setActive] = useState(!defer)
  const [inView, setInView] = useState(false)
  const [motionAllowed, setMotionAllowed] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)
  const [soundOn, setSoundOn] = useState(false)
  const [hasPlayed, setHasPlayed] = useState(false)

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
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotionPreference = () => setMotionAllowed(!motion.matches)
    updateMotionPreference()
    motion.addEventListener('change', updateMotionPreference)
    return () => motion.removeEventListener('change', updateMotionPreference)
  }, [])

  useEffect(() => {
    const player = video.current
    if (!player) return
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting)
    }, { rootMargin: '200px', threshold: 0 })
    observer.observe(player)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const player = video.current
    if (!player || !active) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let retries = 0
    let stalledChecks = 0
    let lastTime = player.currentTime
    const shouldPlay = () => inView && !motion.matches && !userPaused.current && !document.hidden
    const syncPlayback = () => {
      if (!shouldPlay()) player.pause()
      else void player.play().catch(() => {
        if (player.paused) setPlaying(false)
      })
    }
    // A play request can arrive before enough media has loaded, especially on slow connections.
    const onCanPlay = () => { if (shouldPlay() && player.paused) syncPlayback() }
    const watchdog = window.setInterval(() => {
      if (!shouldPlay() || player.currentTime !== lastTime) {
        lastTime = player.currentTime
        stalledChecks = 0
        return
      }
      stalledChecks += 1
      if (stalledChecks < 3 || retries >= 2) return
      retries += 1
      stalledChecks = 0
      // Reload only after sustained lack of progress. Ordinary buffering can recover itself.
      player.load()
      syncPlayback()
    }, 4000)
    syncPlayback()
    player.addEventListener('canplay', onCanPlay)
    motion.addEventListener('change', syncPlayback)
    document.addEventListener('visibilitychange', syncPlayback)
    return () => {
      window.clearInterval(watchdog)
      player.removeEventListener('canplay', onCanPlay)
      motion.removeEventListener('change', syncPlayback)
      document.removeEventListener('visibilitychange', syncPlayback)
    }
  }, [active, inView])

  function togglePlayback() {
    const player = video.current
    if (!player) return
    if (player.paused) {
      userPaused.current = false
      void player.play().catch(() => setPlaying(false))
    } else {
      userPaused.current = true
      player.pause()
    }
  }

  return (
    <>
      <video
        ref={video}
        src={active ? src : undefined}
        poster={poster}
        autoPlay={active && inView && motionAllowed && !userPaused.current}
        muted={!soundOn}
        loop
        playsInline
        preload={active ? 'auto' : 'none'}
        aria-label={label}
        onPlaying={() => { setPlaying(true); setHasPlayed(true) }}
        onPause={() => setPlaying(false)}
        onVolumeChange={() => setSoundOn(!video.current?.muted)}
        onError={() => setFailed(true)}
      />
      {closingTitle && !hasPlayed && (
        <div className="case-closing-fallback" aria-hidden="true">
          <h2>{closingTitle}</h2>
        </div>
      )}
      {active && !failed && (
        <>
        {soundControl && (
          <button className="showreel-toggle showreel-sound-toggle" type="button" onClick={() => {
            const player = video.current
            if (!player) return
            player.muted = !player.muted
            setSoundOn(!player.muted)
          }} aria-label={soundOn ? 'Mute sound' : 'Unmute sound'}>
            {soundOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>
        )}
        <button className="showreel-toggle" type="button" onClick={togglePlayback} aria-label={`${playing ? 'Pause' : 'Play'} ${label}`}>
          {playing ? <Pause size={18} /> : <Play size={18} />}
        </button>
        </>
      )}
    </>
  )
}

export function Showreel() {
  return (
    <section className="showreel" aria-label="Studio showreel">
      <LoopingVideo src={heroReelSrc} poster="/images/video-posters/landing-showreel.webp" label="Hega Studios showreel" />
    </section>
  )
}
