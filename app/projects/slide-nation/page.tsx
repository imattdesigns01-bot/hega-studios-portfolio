import type { Metadata } from 'next'
import Image from 'next/image'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { ContactSection } from '@/components/contact-section'
import { LoopingVideo } from '@/components/showreel'
import { ProjectPagination } from '@/components/project-pagination'

export const metadata: Metadata = {
  title: 'Slide Nation — Hega Studios',
  description: 'The Expansion Tour, a concert-inspired year-end experience for Slide.',
}

function NationImage({ id, alt, square = false }: { id: number; alt: string; square?: boolean }) {
  return (
    <div className={`case-media ${square ? 'case-media--square' : 'case-media--wide'}`}>
      <Image src={`/images/slide-nation/${id}.webp`} alt={alt} fill sizes={square ? '(max-width: 600px) 100vw, 45vw' : '90vw'} style={id === 24 ? { objectPosition: 'center top' } : undefined} />
    </div>
  )
}

export default function SlideNationPage() {
  return (
    <main id="top">
      <SiteHeader />
      <section className="case-hero">
        <h1>Slide Nation</h1>
        <p className="case-subtitle">The Expansion Tour</p>
        <div className="case-meta">
          <div><span>Client</span><b>Slide Home Insurance</b></div>
          <div><span>Year</span><b>2026</b></div>
          <div><span>Services</span><b>Branding, Marketing Design, Motion Design</b></div>
        </div>
      </section>
      <section className="case-media case-media--wide" aria-label="Slide Nation logo animation">
        <LoopingVideo src="/videos/slide-nation-logo.mp4" poster="/images/slide-nation/6.webp" label="Slide Nation logo animation" />
      </section>
      <section className="case-about">
        <div className="case-about-label"><span>About</span></div>
        <div className="case-about-copy">
          <p className="case-about-lead">Slide Nation transformed the year-end event into a concert-inspired celebration of Slide’s growth, expanding footprint, and the people driving it forward.</p>
          <p className="case-about-body">Tour-inspired signage and exclusive merchandise set the stage. Each state became a tour stop, inviting Sliders to explore unique experiences and collect items inspired by the places where Slide writes business or is launching soon.</p>
        </div>
      </section>
      <section className="case-gallery" aria-label="Slide Nation event and campaign gallery">
        <NationImage id={3} alt="Slide Nation event stage under purple lighting" />
        <div className="case-grid-2">
          <div className="case-media case-media--square">
            <Image src="/images/slide-nation/cap.gif" alt="Slide Nation snapback cap designs" fill unoptimized />
          </div>
          <NationImage id={11} alt="Slide Nation tote bag" square />
        </div>
        <NationImage id={12} alt="Slide Nation tour billboard" />
        <NationImage id={5} alt="Sliders gathered at the year-end event" />
        <div className="case-grid-2">
          <NationImage id={21} alt="Slide branded apparel" square />
          <NationImage id={8} alt="Slide Nation notebooks" square />
          <NationImage id={4} alt="Slide Nation stage presentation" square />
          <NationImage id={13} alt="Slide Nation tour T-shirt design" square />
        </div>
        <div className="case-media case-media--wide">
          <Image src="/images/slide-nation/pattern.gif" alt="Slide Nation graphic patterns" fill unoptimized />
        </div>
        <NationImage id={9} alt="Slide Nation outdoor banners" />
        <div className="case-grid-2">
          <NationImage id={14} alt="Slide Nation event badge" square />
          <NationImage id={15} alt="Slide Nation tour shirt" square />
        </div>
        <NationImage id={22} alt="Sliders participating in the event" />
        <div className="case-grid-2">
          <NationImage id={16} alt="Slide Nation event credentials and notebooks" square />
          <NationImage id={1} alt="Slide Nation record-inspired packaging" square />
        </div>
        <div className="case-media case-media--wide">
          <LoopingVideo
            src={process.env.NODE_ENV === 'development'
              ? '/videos/slide-nation-flag-local.mp4'
              : 'https://wwvcalymfer9lot8.public.blob.vercel-storage.com/Flag%20Video.mp4'}
            poster="/images/slide-nation/10.webp"
            label="Slide Nation flag animation"
            defer
          />
        </div>
        <div className="case-grid-2">
          <NationImage id={17} alt="Slide Nation event signage" square />
          <NationImage id={18} alt="Slingo Station sign" square />
        </div>
        <NationImage id={7} alt="Slide’s Expansion Overview on the event screen" />
        <NationImage id={0} alt="Slide Nation state tour stop wall" />
        <div className="case-grid-2">
          <NationImage id={10} alt="Slide Nation flag on a building" square />
          <NationImage id={24} alt="Slide Nation outdoor billboard" square />
          <NationImage id={20} alt="Slide Nation handheld flag" square />
          <NationImage id={19} alt="Slide Nation tour tickets" square />
        </div>
        <NationImage id={2} alt="Slide Nation registration area" />
      </section>
      <ProjectPagination previous={{ href: '/projects/slide', label: 'Slide' }} next={{ href: '/projects/henrys-camera', label: "Henry's Camera" }} />
      <ContactSection />
      <SiteFooter />
    </main>
  )
}
