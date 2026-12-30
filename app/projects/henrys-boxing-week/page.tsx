import type { Metadata } from 'next'
import Image from 'next/image'
import { SiteHeader } from '@/components/site-header'
import { ContactSection } from '@/components/contact-section'
import { SiteFooter } from '@/components/site-footer'
import { ProjectPagination } from '@/components/project-pagination'

export const metadata: Metadata = {
  title: "Henry's Boxing Week Sale — Hega Studios",
  description: "A seasonal Boxing Week campaign for Henry's Camera across print, digital and outdoor placements.",
}

type BoxingWeekImage = { name: string; alt: string }

function CampaignMedia({ image, square = false, priority = false }: {
  image: BoxingWeekImage
  square?: boolean
  priority?: boolean
}) {
  return (
    <div className={`case-media ${square ? 'case-media--square' : 'case-media--wide'}`}>
      <Image
        src={`/images/henrys-boxing-week/${image.name}.webp`}
        alt={image.alt}
        fill
        priority={priority}
        sizes={square ? '(max-width: 600px) 100vw, 50vw' : '100vw'}
      />
    </div>
  )
}

function CampaignPair({ images }: { images: [BoxingWeekImage, BoxingWeekImage] }) {
  return (
    <div className="case-grid-2">
      {images.map(item => <CampaignMedia key={item.name} image={item} square />)}
    </div>
  )
}

const image = (name: string, alt: string): BoxingWeekImage => ({ name, alt })

export default function HenrysBoxingWeekPage() {
  return (
    <main id="top">
      <SiteHeader />
      <section className="case-hero">
        <h1>Boxing Week Sale</h1>
        <p className="case-subtitle">Close out the year with big savings.</p>
        <div className="case-meta">
          <div><span>Client</span><b>Henry&apos;s Camera</b></div>
          <div><span>Year</span><b>2026</b></div>
          <div><span>Services</span><b>Branding, Marketing Design, Motion Design</b></div>
        </div>
      </section>

      <CampaignMedia image={image('hero', "A photographer in an orange jacket capturing a winter scene for Henry's Boxing Week campaign")} priority />

      <section className="case-about">
        <div className="case-about-label"><span>About</span></div>
        <div className="case-about-copy">
          <p className="case-about-lead">
            Henry&apos;s Camera closed out the year with a Boxing Week campaign built around big savings for photographers and creators.
          </p>
          <p className="case-about-body">
            A winter campaign image and bold sale typography brought the offer to life across product promotions, with clear savings and featured gear at the centre of each design.
          </p>
          <p className="case-about-body">
            The campaign moved across social, print, web and outdoor placements, keeping the seasonal offer recognizable wherever customers encountered it.
          </p>
        </div>
      </section>

      <section className="case-gallery" aria-label="Henry's Camera Boxing Week Sale campaign showcase">
        <CampaignMedia image={image('phone-in-jeans', 'Boxing Week social campaign on a phone tucked into a jacket')} />
        <CampaignMedia image={image('storefront-posters', 'Three Henry’s Boxing Week offers in storefront poster frames')} />
        <CampaignMedia image={image('building-banner', 'Henry’s Boxing Week campaign on a tall building banner')} />
        <CampaignMedia image={image('imac', 'Henry’s Boxing Week offers displayed on a desktop computer')} />
        <CampaignPair images={[
          image('portrait-billboard', 'Henry’s Boxing Week campaign on an outdoor billboard'),
          image('handheld-poster', 'Boxing Week campaign poster held up outdoors'),
        ]} />
        <CampaignMedia image={image('large-road-billboard', 'Henry’s Boxing Week campaign on a roadside billboard')} />
        <CampaignMedia image={image('reader', 'A shopper reviewing the Henry’s Boxing Week sale flyer')} />
        <CampaignMedia image={image('phone-pocket', 'Boxing Week social promotion on a phone in a jacket pocket')} />
        <CampaignMedia image={image('key-billboard', 'Henry’s Boxing Week campaign billboard on a city building')} />
        <CampaignMedia image={image('sidewalk-display', 'Henry’s Boxing Week offer on a sidewalk display')} />
        <CampaignMedia image={image('sony-billboard', 'Henry’s Boxing Week Sony camera offer on a large billboard')} />
        <CampaignMedia image={image('lens-sign', 'Henry’s Boxing Week offer on camera lenses displayed outdoors')} />
        <CampaignMedia image={image('tablet', 'Henry’s Boxing Week campaign displayed on a tablet')} />
        <CampaignMedia image={image('poster-stand', 'Henry’s Boxing Week offer on a freestanding poster display')} />
      </section>
      <ProjectPagination
        previous={{ href: '/projects/henrys-black-friday', label: "Henry's Black Friday" }}
        next={{ href: '/projects/dgytal', label: 'Dgytal' }}
      />
      <ContactSection />
      <SiteFooter />
    </main>
  )
}
