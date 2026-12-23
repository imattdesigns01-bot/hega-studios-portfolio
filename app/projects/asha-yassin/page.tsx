import type { Metadata } from 'next'
import Image from 'next/image'
import { SiteHeader } from '@/components/site-header'
import { ContactSection } from '@/components/contact-section'
import { SiteFooter } from '@/components/site-footer'
import { ProjectPagination } from '@/components/project-pagination'

export const metadata: Metadata = {
  title: 'Asha Yassin Interview — Hega Studios',
  description: 'An interview with Asha Yassin, created by Hega Studios.',
}

export default function AshaYassinPage() {
  return (
    <main id="top">
      <SiteHeader />
      <section className="case-hero">
        <h1>Asha Yassin Interview</h1>
        <p className="case-subtitle">A conversation with Asha Yassin</p>
        <div className="case-meta">
          <div><span>Client</span><b>Kadri Psychology</b></div>
          <div><span>Year</span><b>2025</b></div>
          <div><span>Services</span><b>Interview, Video Production</b></div>
        </div>
      </section>

      <div className="case-media case-media--wide" aria-label="Asha Yassin interview preview">
        <Image
          src="/images/work-asha-yassin.gif"
          alt="Asha Yassin speaking in an interview at Kadri Psychology"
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
            An interview with Asha Yassin, clinical counsellor at Kadri Psychology.
          </p>
          <p className="case-about-body">
            The conversation introduces Asha and offers a look inside the Kadri Psychology practice.
          </p>
        </div>
      </section>

      <section className="case-gallery" aria-label="Asha Yassin interview video">
        <div className="case-media case-media--wide">
          <video
            src="https://wwvcalymfer9lot8.public.blob.vercel-storage.com/Interview_Session_Asha_Yassin.mp4"
            poster="/images/video-posters/asha-yassin-video.webp"
            autoPlay
            muted
            controls
            playsInline
            preload="metadata"
            aria-label="Asha Yassin interview video"
          />
        </div>
      </section>

      <ProjectPagination previous={{ href: '/projects/bees-treats', label: "Bee's Treats Xmas Ad" }} />
      <ContactSection />
      <SiteFooter />
    </main>
  )
}
