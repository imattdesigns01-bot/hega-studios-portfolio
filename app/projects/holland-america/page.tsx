import type { Metadata } from 'next'
import Image from 'next/image'
import { SiteHeader } from '@/components/site-header'
import { ContactSection } from '@/components/contact-section'
import { SiteFooter } from '@/components/site-footer'
import { LoopingVideo } from '@/components/showreel'
import { ProjectPagination } from '@/components/project-pagination'

export const metadata: Metadata = {
  title: 'Holland America Line — Hega Studios',
  description: 'Sail of a Lifetime, a creative campaign for Holland America Line across digital, print and outdoor media.',
}

type CampaignImage = { name: string; alt: string }

function CampaignMedia({
  image,
  square = false,
  priority = false,
}: {
  image: CampaignImage
  square?: boolean
  priority?: boolean
}) {
  return (
    <div className={`case-media ${square ? 'case-media--square' : 'case-media--wide'}`}>
      <Image
        src={`/images/holland-america/${image.name}.webp`}
        alt={image.alt}
        fill
        priority={priority}
        sizes={square ? '(max-width: 600px) 100vw, 50vw' : '100vw'}
      />
    </div>
  )
}

const image = (name: string, alt: string): CampaignImage => ({ name, alt })

export default function HollandAmericaCaseStudyPage() {
  return (
    <main id="top">
      <SiteHeader />
      <section className="case-hero">
        <h1>Holland America Line</h1>
        <p className="case-subtitle">Sail of a Lifetime</p>
        <div className="case-meta">
          <div><span>Client</span><b>Holland America Line</b></div>
          <div><span>Year</span><b>2024</b></div>
          <div><span>Services</span><b>Campaigns, Marketing Design</b></div>
        </div>
      </section>

      <CampaignMedia
        image={image('hero', 'Holland America Line cruise ships beneath the Sail of a Lifetime headline')}
        priority
      />

      <section className="case-about">
        <div className="case-about-label"><span>About</span></div>
        <div className="case-about-copy">
          <p className="case-about-lead">
            Sail of a Lifetime brings the Holland America Line experience to life through
            campaign creative inspired by the destinations, people and moments along the way.
          </p>
          <p className="case-about-body">
            The campaign pairs evocative travel photography with the line&apos;s distinctive blue
            and orange palette, creating a recognizable visual language across digital, print
            and outdoor formats.
          </p>
          <p className="case-about-body">
            From destination brochures and onboard merchandise to promotional offers and
            large-format placements, the creative adapts to each touchpoint throughout the journey.
          </p>
        </div>
      </section>

      <section className="case-gallery" aria-label="Holland America Line campaign showcase">
        <div className="case-media case-media--wide" style={{ aspectRatio: '1860 / 1080' }}>
          <LoopingVideo
            src="/videos/holland-america-reel.mp4"
            poster="/images/video-posters/holland-america-reel.webp"
            label="Holland America campaign reel"
            defer
            soundControl
          />
        </div>
        <CampaignMedia image={image('brochures', 'Holland America Line destination brochures arranged on a wooden table')} />
        <CampaignMedia image={image('denim', 'Holland America Line branded shirt under a denim jacket')} />
        <CampaignMedia image={image('mobile', 'Holland America Line promotional offer displayed on a phone')} />
        <div className="case-grid-2">
          {[
            image('whale', 'Whale breaching against a mountain backdrop'),
            image('salmon', 'Grilled salmon served with capers and dill'),
            image('travelers', 'Travelers in red jackets taking a selfie'),
            image('ship', 'Holland America Line cruise ship sailing at sea'),
          ].map((item) => <CampaignMedia key={item.name} image={item} square />)}
        </div>
        <CampaignMedia image={image('brochure-grid', 'Holland America Line brochures for eight destinations')} />
        <CampaignMedia image={image('city-banner', 'Holland America Line 3 Day Deal banner on a city building')} />
        <div className="case-media case-media--wide">
          <LoopingVideo
            src="/videos/holland-scroll.mp4"
            poster="/images/video-posters/holland-scroll.webp"
            label="Holland America 3 Day Deal campaign scroll"
            defer
          />
        </div>
        <CampaignMedia image={image('phone-strip', 'Holland America Line campaign on a phone resting on striped fabric')} />
        <CampaignMedia image={image('gift-card', 'Hands holding a Holland America Line branded card')} />
        <CampaignMedia image={image('beach', 'Traveler relaxing on a beach with a Holland America Line towel')} />
        <CampaignMedia image={image('leaflets', 'Holland America Line Alaska promotional leaflets')} />
        <div className="case-grid-2">
          <CampaignMedia image={image('offer-panels', 'Holland America Line premium amenities offer panels')} square />
          <CampaignMedia image={image('pole-sign', 'Time of Your Life in Europe campaign on a pole sign')} square />
        </div>
        <CampaignMedia image={image('billboard', 'Holland America Line Alaska glacier campaign on a large billboard')} />
      </section>
      <ProjectPagination
        previous={{ href: '/projects/dgytal', label: 'Dgytal' }}
        next={{ href: '/projects/bees-treats', label: "Bee's Treats Xmas Ad" }}
      />
      <ContactSection />
      <SiteFooter />
    </main>
  )
}
