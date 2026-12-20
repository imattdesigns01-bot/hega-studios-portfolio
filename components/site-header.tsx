'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowRight, Menu, X } from 'lucide-react'

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    const updateHeader = () => {
      setScrolled(window.scrollY > 10)
    }

    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateHeader)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  const isProjects = pathname === '/projects' || pathname.startsWith('/projects/')
  const isServices = pathname === '/services'
  const isAbout = pathname === '/about'
  const isContact = pathname === '/contact'

  return (
    <header className={`site-header${scrolled || menuOpen ? ' site-header--solid' : ''}`}>
      <Link className="brand-small" href="/" aria-label="Hega Studios home" onClick={() => setMenuOpen(false)}>
        <img src="/hega-studios-logo.svg" alt="Hega Studios" />
      </Link>
      <nav id="site-navigation" aria-label="Main navigation" className={menuOpen ? 'site-nav--open' : undefined}>
        <Link href="/projects" onClick={() => setMenuOpen(false)} className={isProjects ? 'nav-link--active' : undefined}>
          Projects
        </Link>
        <Link href="/services" onClick={() => setMenuOpen(false)} className={isServices ? 'nav-link--active' : undefined}>Services</Link>
        <Link href="/about" onClick={() => setMenuOpen(false)} className={isAbout ? 'nav-link--active' : undefined}>About</Link>
        <Link href="/contact" onClick={() => setMenuOpen(false)} className={isContact ? 'nav-link--active' : undefined}>Contact</Link>
      </nav>
      <Link className="talk-link" href={isContact ? '#contact' : '/contact'} onClick={() => setMenuOpen(false)}>
        Let&apos;s Talk <ArrowRight size={14} />
      </Link>
      <button
        ref={menuButton}
        type="button"
        className="mobile-menu-button"
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={menuOpen}
        aria-controls="site-navigation"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>
    </header>
  )
}
