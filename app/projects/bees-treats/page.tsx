import type { Metadata } from 'next'
import Image from 'next/image'
import { SiteHeader } from '@/components/site-header'
import { ContactSection } from '@/components/contact-section'
import { SiteFooter } from '@/components/site-footer'
import { ProjectPagination } from '@/components/project-pagination'

export const metadata: Metadata = {
  title: "Bee's Treats Xmas Ad — Hega Studios",
  description: "A festive Christmas campaign for Bee's Treats, created by Hega Studios.",
}

export default function BeesTreatsPage() {
  return (
    <main id="top">
      <SiteHeader />
      <section className="case-hero">
        <h1>Bee&apos;s Treats Xmas Ad</h1>
        <p className="case-subtitle">Christmas Campaign</p>
        <div className="case-meta">
          <div><span>Client</span><b>Bee&apos;s Treats</b></div>
          <div><span>Year</span><b>2025</b></div>
          <div><span>Services</span><b>Campaign, Video Production</b></div>
        </div>
      </section>

      <div className="case-media case-media--wide" aria-label="Bee&apos;s Treats Christmas campaign preview">
        <Image
          src="/images/work-bees-treats.gif"
          alt="Bee&apos;s Treats Christmas campaign, featuring holiday baking and family moments"
          fill
          unoptimized
          priority
          sizes="100vw"
        />
      </div>

      <section className="case-about">
        <div className="case-about-label"><span>About</span></div>
        <div className="case-about-copy">
          <p className="case-about-lead">
            A festive Christmas campaign for Bee&apos;s Treats, bringing holiday baking and family moments together.
          </p>
          <p className="case-about-body">
            The campaign follows the warmth and joy of the season through treats made to share and moments spent together.
          </p>
        </div>
      </section>

      <section className="case-gallery" aria-label="Bee&apos;s Treats Christmas ad video">
        <div className="case-media case-media--wide">
          <video
            src={process.env.NODE_ENV === 'development'
              ? '/videos/bees-treats-local.mp4'
              : 'https://wwvcalymfer9lot8.public.blob.vercel-storage.com/Xmas%20Ad%20Video.mp4'}
            poster="/images/video-posters/bees-treats-video.webp"
            autoPlay
            muted
            controls
            playsInline
            preload="metadata"
            aria-label="Bee&apos;s Treats Christmas ad video"
          />
        </div>
      </section>

      <ProjectPagination
        previous={{ href: '/projects/holland-america', label: 'Holland America' }}
        next={{ href: '/projects/asha-yassin', label: 'Asha Yassin Interview' }}
      />
      <ContactSection />
      <SiteFooter />
    </main>
  )
}
