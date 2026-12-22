import type { Metadata } from 'next'
import Image from 'next/image'
import { SiteHeader } from '@/components/site-header'
import { ContactSection } from '@/components/contact-section'
import { SiteFooter } from '@/components/site-footer'
import { LoopingVideo } from '@/components/showreel'
import { ProjectPagination } from '@/components/project-pagination'

export const metadata: Metadata = {
  title: 'Dgytal Designs & Marketing — Hega Studios',
  description: 'A brand identity and marketing design system for Dgytal, a creative partner for small and medium-sized businesses.',
}

type DgytalImage = { name: string; alt: string }

function DgytalMedia({
  image,
  square = false,
  priority = false,
}: {
  image: DgytalImage
  square?: boolean
  priority?: boolean
}) {
  return (
    <div className={`case-media ${square ? 'case-media--square' : 'case-media--wide'}`}>
      <Image
        src={`/images/dgytal/${image.name}.webp`}
        alt={image.alt}
        fill
        priority={priority}
        sizes={square ? '(max-width: 600px) 100vw, 50vw' : '100vw'}
      />
    </div>
  )
}

function DgytalPair({ images }: { images: [DgytalImage, DgytalImage] }) {
  return (
    <div className="case-grid-2">
      {images.map((image) => <DgytalMedia key={image.name} image={image} square />)}
    </div>
  )
}

const image = (name: string, alt: string): DgytalImage => ({ name, alt })

export default function DgytalCaseStudyPage() {
  return (
    <main id="top">
      <SiteHeader />
      <section className="case-hero">
        <h1>Dgytal Designs &amp;<br className="desktop-break" /> Marketing</h1>
        <p className="case-subtitle">Business Growth Partner for SMEs</p>
        <div className="case-meta">
          <div><span>Client</span><b>Dgytal</b></div>
          <div><span>Year</span><b>2024</b></div>
          <div><span>Services</span><b>Branding, Marketing Design</b></div>
        </div>
      </section>

      <DgytalMedia
        image={image('hero', 'The Dgytal team collaborating around a studio table')}
        priority
      />

      <section className="case-about">
        <div className="case-about-label"><span>About</span></div>
        <div className="case-about-copy">
          <p className="case-about-lead">
            Dgytal needed a distinctive identity that reflected its role as a creative growth
            partner for small and medium-sized businesses.
          </p>
          <p className="case-about-body">
            We developed a visual identity that pairs expressive typography with a bold orange
            and deep navy palette. The system gives Dgytal a recognizable presence across its
            print and digital communications.
          </p>
          <p className="case-about-body">
            From stationery and merchandise to social content and web design, each application
            carries the identity through with a consistent, confident look.
          </p>
        </div>
      </section>

      <section className="case-gallery" aria-label="Dgytal brand showcase">
        <div className="case-media case-media--wide">
          <LoopingVideo
            src="/videos/dgytal-logo-animation.mp4"
            poster="/images/dgytal/brand-mark.webp"
            label="Dgytal Designs & Marketing logo animation"
            defer
          />
        </div>
        <DgytalPair images={[
          image('mug', 'Ceramic mug featuring the Dgytal logo'),
          image('business-card', 'Hand holding a Dgytal business card'),
        ]} />
        <div className="case-grid-2">
          {[
            image('logo-white', 'White Dgytal logo on orange'),
            image('logo-orange', 'Orange Dgytal logo on cream'),
            image('logo-navy', 'Navy Dgytal logo on pale blue'),
            image('logo-gradient', 'Navy Dgytal logo on an orange gradient'),
          ].map((item) => (
            <div className="case-media case-media--wide" key={item.name}>
              <Image src={`/images/dgytal/${item.name}.webp`} alt={item.alt} fill sizes="50vw" />
            </div>
          ))}
        </div>
        <DgytalMedia image={image('portfolio', 'Dgytal portfolio book on an orange textured surface')} />
        <DgytalPair images={[
          image('tee', 'Dgytal branded t-shirt'),
          image('keychain', 'Orange Dgytal keychain'),
        ]} />
        <DgytalMedia image={image('sticker', 'Dgytal sticker on a laptop')} />
        <DgytalPair images={[
          image('letterhead', 'Dgytal letterhead and business stationery'),
          image('notebook', 'Dgytal notebooks on a wooden desk'),
        ]} />
        <DgytalMedia image={image('team', 'Dgytal team members working together in the studio')} />
        <div className="case-media case-media--wide">
          <LoopingVideo
            src="/videos/dgytal-scroll.mp4"
            poster="/images/dgytal/social.webp"
            label="Dgytal social media design scroll"
            defer
          />
        </div>
        <DgytalMedia image={image('mobile', 'Dgytal social content displayed on a phone')} />
        <DgytalMedia image={image('flyer', 'Dgytal marketing flyers for creative business growth')} />
        <DgytalMedia image={image('office', 'Dgytal identity displayed on a conference room wall')} />
        <DgytalMedia image={image('stand', 'Dgytal promotional display stand outdoors')} />
        <DgytalMedia image={image('laptop', 'Dgytal website displayed on a laptop')} />
      </section>
      <ProjectPagination
        previous={{ href: '/projects/henrys-camera', label: "Henry's Camera" }}
        next={{ href: '/projects/holland-america', label: 'Holland America' }}
      />
      <ContactSection />
      <SiteFooter />
    </main>
  )
}
