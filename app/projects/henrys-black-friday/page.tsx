import type { Metadata } from 'next'
import Image from 'next/image'
import { SiteHeader } from '@/components/site-header'
import { ContactSection } from '@/components/contact-section'
import { SiteFooter } from '@/components/site-footer'
import { ProjectPagination } from '@/components/project-pagination'
import { LoopingVideo } from '@/components/showreel'

export const metadata: Metadata = {
  title: "Henry's Black Friday — Hega Studios",
  description: "A bold Black Friday campaign for Henry's Camera, spanning outdoor, print and digital placements.",
}

type BlackFridayImage = { name: string; alt: string }

function CampaignMedia({ image, square = false, priority = false }: {
  image: BlackFridayImage
  square?: boolean
  priority?: boolean
}) {
  return (
    <div className={`case-media ${square ? 'case-media--square' : 'case-media--wide'}`}>
      <Image
        src={`/images/henrys-black-friday/${image.name}.webp`}
        alt={image.alt}
        fill
        priority={priority}
        sizes={square ? '(max-width: 600px) 100vw, 50vw' : '100vw'}
      />
    </div>
  )
}

function CampaignPair({ images }: { images: [BlackFridayImage, BlackFridayImage] }) {
  return (
    <div className="case-grid-2">
      {images.map(item => <CampaignMedia key={item.name} image={item} square />)}
    </div>
  )
}

const image = (name: string, alt: string): BlackFridayImage => ({ name, alt })

export default function HenrysBlackFridayPage() {
  return (
    <main id="top">
      <SiteHeader />
      <section className="case-hero">
        <h1>Henry&apos;s Black Friday</h1>
        <p className="case-subtitle">Big savings on the gear you love.</p>
        <div className="case-meta">
          <div><span>Client</span><b>Henry&apos;s Camera</b></div>
          <div><span>Year</span><b>2026</b></div>
          <div><span>Services</span><b>Branding, Marketing Design, Motion Design</b></div>
        </div>
      </section>

      <CampaignMedia image={image('hero', "Henry's Black Friday campaign on a building billboard")} priority />

      <section className="case-about">
        <div className="case-about-label"><span>About</span></div>
        <div className="case-about-copy">
          <p className="case-about-lead">
            Henry&apos;s Camera brought its Black Friday offers to life with a bold campaign built for camera lovers and creators.
          </p>
          <p className="case-about-body">
            A high contrast visual system paired product photography with a strong campaign lockup, carrying the promotion across outdoor placements, print and digital experiences.
          </p>
          <p className="case-about-body">
            From billboards and city displays to email and online shopping, each touchpoint made the seasonal offers easy to spot and explore.
          </p>
        </div>
      </section>

      <section className="case-gallery" aria-label="Henry's Camera Black Friday campaign showcase">
        <CampaignMedia image={image('billboard', "Henry's Black Friday billboard on a city building")} />
        <div className="case-media case-media--wide">
          <LoopingVideo
            src="/videos/henrys-black-friday.mp4"
            poster="/images/henrys-black-friday/lockup.webp"
            label="Henry's Black Friday campaign video"
            defer
          />
        </div>
        <CampaignPair images={[
          image('flyer', 'Henry’s Black Friday printed flyer'),
          image('envelopes', 'Henry’s Black Friday campaign mailers'),
        ]} />
        <CampaignMedia image={image('tablet', 'Henry’s Black Friday campaign displayed on a tablet')} />
        <CampaignMedia image={image('scene', 'Henry’s Black Friday campaign brochure on a green chair')} />
        <CampaignMedia image={image('phone', 'Henry’s Black Friday promotion displayed on a phone')} />
        <CampaignMedia image={image('large-banner', 'Henry’s Black Friday outdoor banner for lighting and studio gear')} />
        <CampaignMedia image={image('laptop', 'Henry’s Black Friday campaign on a laptop')} />
        <CampaignMedia image={image('poster-frames', 'Henry’s Black Friday campaign on three outdoor poster frames')} />
        <CampaignMedia image={image('label', 'Black Friday campaign hang tag')} />
        <CampaignMedia image={image('citylight', 'Henry’s Black Friday campaign in a city storefront display')} />
        <CampaignMedia image={image('bus-stop', 'Henry’s Black Friday offer on a sidewalk display')} />
        <CampaignMedia image={image('iphone', 'Henry’s Black Friday campaign shown on a phone held by a shopper')} />
        <CampaignMedia image={image('van', 'Henry’s Black Friday campaign on a delivery van')} />
        <div className="case-media case-media--wide">
          <Image
            src="/images/henrys-black-friday/email-build.gif"
            alt="Henry’s Black Friday campaign email build sequence"
            fill
            unoptimized
            sizes="100vw"
          />
        </div>
      </section>
      <ProjectPagination
        previous={{ href: '/projects/henrys-camera', label: 'The Gift of Lasting Moments' }}
        next={{ href: '/projects/henrys-boxing-week', label: "Henry's Boxing Week Sale" }}
      />
      <ContactSection />
      <SiteFooter />
    </main>
  )
}
