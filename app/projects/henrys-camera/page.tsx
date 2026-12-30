import type { Metadata } from 'next'
import Image from 'next/image'
import { SiteHeader } from '@/components/site-header'
import { ContactSection } from '@/components/contact-section'
import { SiteFooter } from '@/components/site-footer'
import { LoopingVideo } from '@/components/showreel'
import { ProjectPagination } from '@/components/project-pagination'

export const metadata: Metadata = {
  title: "The Gift of Lasting Moments — Henry's Camera | Hega Studios",
  description: "A holiday gift guide campaign for Henry's Camera, spanning digital, print and outdoor creative.",
}

type CampaignImage = { name: string; alt: string; extension?: 'webp' | 'jpg' | 'gif' }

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
        src={`/images/henrys-camera/${image.name}.${image.extension ?? 'webp'}`}
        alt={image.alt}
        fill
        priority={priority}
        unoptimized={image.extension === 'gif'}
        sizes={square ? '(max-width: 600px) 100vw, 50vw' : '100vw'}
      />
    </div>
  )
}

function CampaignPair({ images }: { images: [CampaignImage, CampaignImage] }) {
  return (
    <div className="case-grid-2">
      {images.map((image) => <CampaignMedia key={image.name} image={image} square />)}
    </div>
  )
}

const image = (name: string, alt: string, extension?: CampaignImage['extension']): CampaignImage => ({ name, alt, extension })

export default function HenrysCameraCaseStudyPage() {
  return (
    <main id="top">
      <SiteHeader />
      <section className="case-hero">
        <h1>The Gift of Lasting<br className="desktop-break" /> Moments</h1>
        <p className="case-subtitle">For Every Moment Worth Keeping.</p>
        <div className="case-meta">
          <div><span>Client</span><b>Henry&apos;s Camera</b></div>
          <div><span>Year</span><b>2026</b></div>
          <div><span>Services</span><b>Branding, Marketing Design, Motion Design</b></div>
        </div>
      </section>

      <CampaignMedia
        image={image('hero', "A red-gloved hand holds a phone displaying Henry's holiday campaign")}
        priority
      />

      <section className="case-about">
        <div className="case-about-label"><span>About</span></div>
        <div className="case-about-copy">
          <p className="case-about-lead">
            Henry&apos;s Camera wanted a holiday campaign that connected the joy of giving with
            the moments people capture and keep.
          </p>
          <p className="case-about-body">
            We developed The Gift of Lasting Moments, a festive creative platform for a gift
            guide built around photography and the tools creators love. A bright seasonal palette
            and expressive typography carry the campaign across paid media, print and outdoor placements.
          </p>
          <p className="case-about-body">
            The visual system extends to the online gift guide, product categories, partner
            promotions and email, giving each format a consistent holiday look.
          </p>
        </div>
      </section>

      <section className="case-gallery henrys-gallery" aria-label="Henry's Camera campaign showcase">
        <CampaignMedia image={image('campaign-billboard', 'The Gift of Lasting Moments campaign on a backlit indoor billboard', 'jpg')} />
        <div className="case-grid-2">
          <div className="case-media case-media--square">
            <LoopingVideo
              src="/videos/gift-of-lasting-moments-logo.mp4"
              poster="/images/video-posters/gift-of-lasting-moments-logo.webp"
              label="The Gift of Lasting Moments logo animation"
              defer
            />
          </div>
          <CampaignMedia image={image('campaign-colors', 'The campaign palette in red, orange, green and teal')} square />
        </div>
        <CampaignMedia image={image('fence-billboard', 'A row of Henry’s holiday gift campaign billboards', 'jpg')} />
        <CampaignMedia image={image('citylight', "Henry's and Panasonic campaign poster in a citylight display")} />
        <CampaignMedia image={image('foldable-phone', "Henry's holiday gift guide displayed on a folding phone", 'jpg')} />
        <CampaignMedia image={image('family', 'A family outdoors sharing a moment with a camera')} />
        <CampaignMedia image={image('gift-tag-new', 'A Gift of Lasting Moments tag on a wrapped present', 'jpg')} />
        <CampaignMedia image={image('laptop', "Henry's gift guide displayed on a laptop")} />
        <CampaignPair images={[
          image('campaign-guide', 'Printed Gift of Lasting Moments guide held outdoors', 'jpg'),
          image('billboard-offer', 'On Sale and In Stock holiday campaign billboard', 'jpg'),
        ]} />
        <CampaignMedia image={image('ipad-campaign', 'The Henry’s holiday gift guide displayed on a tablet', 'jpg')} />
        <CampaignMedia image={image('street-kiosk', 'The Gift of Lasting Moments on a street-side display', 'jpg')} />
        <CampaignMedia image={image('partner-billboards', 'Rotating Henry’s holiday campaign billboards for DJI, Fujifilm, Nikon and Sigma', 'gif')} />
        <CampaignMedia image={image('phone-hand', 'The holiday gift guide on a phone held by hand', 'jpg')} />
        <CampaignMedia image={image('station-poster-new', 'Henry’s and DJI campaign poster at a transit station', 'jpg')} />
        <div className="case-media case-media--wide">
          <picture>
            <source media="(prefers-reduced-motion: reduce)" srcSet="/images/henrys-camera/email.webp" />
            <Image
              src="/images/henrys-camera/gift-of-moments.gif"
              alt="Henry’s and DJI holiday gift guide email campaign"
              fill
              unoptimized
              sizes="100vw"
            />
          </picture>
        </div>
      </section>
      <ProjectPagination
        previous={{ href: '/projects/slide-nation', label: 'Slide Nation' }}
        next={{ href: '/projects/henrys-black-friday', label: "Henry's Black Friday" }}
      />
      <ContactSection />
      <SiteFooter />
    </main>
  )
}
