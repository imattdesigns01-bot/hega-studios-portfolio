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
        src={`/images/henrys-camera/${image.name}.webp`}
        alt={image.alt}
        fill
        priority={priority}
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

const image = (name: string, alt: string): CampaignImage => ({ name, alt })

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
        <CampaignMedia image={image('campaign-banner', 'The Gift of Lasting Moments holiday campaign artwork')} />
        <CampaignPair images={[
          image('stocking-stuffers', 'Red Stocking Stuffers for Creators campaign creative'),
          image('under-500', 'Green Great Gifts Under $500 campaign creative'),
        ]} />
        <CampaignMedia image={image('citylight', "Henry's and Panasonic campaign poster in a citylight display")} />
        <div className="case-grid-2">
          <div className="case-media case-media--square">
            <LoopingVideo
              src="/videos/gift-of-lasting-moments-logo.mp4"
              poster="/images/henrys-camera/campaign-mark.webp"
              label="The Gift of Lasting Moments logo animation"
              defer
            />
          </div>
          <CampaignMedia image={image('campaign-colors', 'Red, orange, green and teal seasonal campaign palette')} square />
        </div>
        <CampaignMedia image={image('foldable', "Henry's holiday gift guide displayed on a folding phone")} />
        <CampaignMedia image={image('family', 'A family outdoors sharing a moment with a camera')} />
        <CampaignMedia image={image('gift-tag', 'A Gift of Lasting Moments tag on a wrapped present')} />
        <CampaignMedia image={image('laptop', "Henry's gift guide displayed on a laptop")} />
        <CampaignMedia image={image('category-grid', 'Campaign graphics for camera equipment and gift price categories')} />
        <CampaignPair images={[
          image('flyer', 'Printed Gift of Lasting Moments guide held outdoors'),
          image('on-sale', 'On Sale & In Stock holiday campaign graphic'),
        ]} />
        <CampaignMedia image={image('street-poster', 'Gift of Lasting Moments street poster display')} />
        <div className="case-grid-2 henrys-brand-grid">
          {[
            image('nikon', "Henry's and Nikon gift promotion"),
            image('dji', "Henry's and DJI gift promotion"),
            image('sigma', "Henry's and Sigma gift promotion"),
            image('fujifilm', "Henry's and Fujifilm gift promotion"),
          ].map((item) => (
            <div className="case-media case-media--wide" key={item.name}>
              <Image src={`/images/henrys-camera/${item.name}.webp`} alt={item.alt} fill sizes="50vw" />
            </div>
          ))}
        </div>
        <CampaignMedia image={image('station-poster', 'Henry’s and DJI campaign poster at a transit station')} />
        <CampaignMedia image={image('mobile', 'Holiday gift guide viewed on a phone')} />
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
        previous={{ href: '/projects/slide', label: 'Slide' }}
        next={{ href: '/projects/dgytal', label: 'Dgytal' }}
      />
      <ContactSection />
      <SiteFooter />
    </main>
  )
}
