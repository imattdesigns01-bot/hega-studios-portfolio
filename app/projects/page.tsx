import type { Metadata } from 'next'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { ContactSection } from '@/components/contact-section'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
  title: 'Projects — Hega Studios',
  description:
    'Explore a selection of our recent work, creative collaborations and the ideas we have brought to life.',
}

const projects = [
  {
    title: 'Slide',
    src: '/images/work-slide.jpg',
    alt: 'Purple woven cloth tag embroidered with the Slide logo',
    position: '50% 50%',
    align: 'right' as const,
    href: '/projects/slide',
  },
  {
    title: "Henry's Camera",
    src: '/images/work-henrys-camera.jpg',
    alt: "Henry's holiday campaign citylight poster mockup — The Gift of Lasting Moments",
    position: '50% 50%',
    align: 'left' as const,
    href: '/projects/henrys-camera',
  },
  {
    title: 'Dgytal',
    src: '/images/work-dgytal-sticker.jpg',
    alt: 'Laptop lid featuring the Dgytal brand sticker against dark stone',
    position: '50% 50%',
    align: 'right' as const,
    href: '/projects/dgytal',
  },
  {
    title: 'Holland America',
    src: '/images/work-holland-america.jpg',
    alt: 'Traveler relaxing in a beach chair draped with a Holland America Line towel facing a cruise ship',
    position: '50% 55%',
    align: 'left' as const,
    href: '/projects/holland-america',
  },
  {
    title: 'SeatGeek',
    src: '/images/work-seatgeek.jpg',
    alt: 'SeatGeek stadium ribbon board branding during a packed college football game',
    position: '50% 50%',
    align: 'right' as const,
    href: '/images/work-seatgeek.jpg',
  },
]

export default function ProjectsPage() {
  return (
    <main id="top">
      <SiteHeader />

      <section className="projects-hero">
        <h1>Projects</h1>
        <p>
          Explore a selection of our recent work, creative
          <br className="desktop-break" /> collaborations and the ideas we&apos;ve brought to life.
        </p>
      </section>

      <section className="projects-showcase" aria-label="All projects">
        {projects.map((project, index) => (
          <a
            href={project.href}
            className={`project-band project-band--${project.align}`}
            key={project.title}
            aria-label={project.href.startsWith('/images/') ? `View ${project.title} artwork (opens in a new tab)` : `View ${project.title} project`}
            target={project.href.startsWith('/images/') ? '_blank' : undefined}
            rel={project.href.startsWith('/images/') ? 'noopener noreferrer' : undefined}
          >
            <Image
              src={project.src}
              alt={project.alt}
              fill
              sizes="100vw"
              priority={index === 0}
              style={{ objectPosition: project.position }}
            />
            <span className="project-band-scrim" aria-hidden="true" />
            <span className="project-band-cta">
              {project.href.startsWith('/images/') ? 'View artwork' : 'View'} <ArrowRight size={20} strokeWidth={1.75} />
            </span>
          </a>
        ))}
      </section>

      <ContactSection />

      <SiteFooter />
    </main>
  )
}
