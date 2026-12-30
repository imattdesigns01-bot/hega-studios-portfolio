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
    title: 'Slide Nation',
    src: '/images/slide-nation/12.webp',
    alt: 'Slide Nation Expansion Tour billboard',
    position: '50% 50%',
    align: 'left' as const,
    href: '/projects/slide-nation',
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
    title: "Henry's Black Friday",
    src: '/images/henrys-black-friday/hero.webp',
    alt: "Henry's Black Friday campaign on a building billboard",
    position: '50% 50%',
    align: 'right' as const,
    href: '/projects/henrys-black-friday',
  },
  {
    title: "Henry's Boxing Week Sale",
    src: '/images/henrys-boxing-week/phone-in-jeans.webp',
    alt: "Henry's Boxing Week offer displayed on a phone in a jacket pocket",
    position: '50% 50%',
    align: 'left' as const,
    href: '/projects/henrys-boxing-week',
  },
  {
    title: 'Dgytal',
    src: '/images/dgytal/mobile.webp',
    alt: 'Dgytal social media design displayed on a phone held against an orange background',
    position: '50% 50%',
    align: 'right' as const,
    href: '/projects/dgytal',
  },
  {
    title: 'Holland America',
    src: '/images/holland-america-cover.webp',
    alt: 'Holland America Line logo above a fleet of cruise ships at sea',
    position: '50% 55%',
    align: 'left' as const,
    href: '/projects/holland-america',
  },
  {
    title: "Bee's Treats Xmas Ad",
    src: '/images/work-bees-treats.gif',
    alt: "Bee's Treats Christmas campaign, featuring holiday baking and family moments",
    position: '50% 50%',
    align: 'right' as const,
    href: '/projects/bees-treats',
  },
  {
    title: 'Asha Yassin Interview',
    src: '/images/work-asha-yassin.gif',
    alt: 'Asha Yassin speaking in an interview at Kadri Psychology',
    position: '50% 50%',
    align: 'left' as const,
    href: '/projects/asha-yassin',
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
              View <ArrowRight size={20} strokeWidth={1.75} />
            </span>
          </a>
        ))}
      </section>

      <ContactSection />

      <SiteFooter />
    </main>
  )
}
