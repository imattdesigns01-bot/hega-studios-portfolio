import type { Metadata } from 'next'
import Image from 'next/image'
import { LoopingVideo } from '@/components/showreel'
import { SiteHeader } from '@/components/site-header'
import { ContactSection } from '@/components/contact-section'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
  title: 'Services — Hega Studios',
  description: 'Explore our brand development, campaigns, content production and marketing design services.',
}

type Service = {
  id: string
  title: string
  intro: string
  imageAlt: string
  details: { title: string; description: string }[]
  video?: string
}

const services: Service[] = [
  {
    id: 'brand-development',
    title: 'Brand Development',
    intro: 'We create compelling brand identities that resonate with your audience, helping you establish a strong presence and foster meaningful connections.',
    imageAlt: 'Slide Home Insurance brand guidelines and visual identity system',
    details: [
      {
        title: 'Brand Discovery & Research',
        description: 'We explore your business, audience and market through research and competitor reviews. These insights shape a clear brand strategy and guide the creative work toward your goals.',
      },
      {
        title: 'Logo & Visual Identity Design',
        description: 'We craft distinctive logos and cohesive visual identities, bringing together color, typography and graphic elements to build recognition across every brand touchpoint.',
      },
      {
        title: 'Brand Guidelines Creation',
        description: 'We create practical guidelines for using your logo, typography, colors, imagery and messaging. Your team gets a clear reference for keeping the brand consistent as it grows.',
      },
    ],
  },
  {
    id: 'campaigns',
    title: 'Campaigns & Advertising',
    intro: 'We turn marketing goals into creative campaigns that connect with your audience across channels and give each message a memorable presence.',
    imageAlt: "Henry's Camera Cyber Monday campaign on a laptop",
    details: [
      {
        title: 'Campaign Strategy & Concepts',
        description: 'We define the audience, message and creative direction for each campaign, building a central idea that can carry across the full range of placements.',
      },
      {
        title: 'Creative Direction & Advertising',
        description: 'From paid social to outdoor advertising, we develop visual concepts and campaign assets that communicate clearly and feel consistent wherever they appear.',
      },
      {
        title: 'Launch & Channel Adaptation',
        description: 'We prepare and adapt creative for digital, print and campaign launches, taking care of the formats and details each channel requires.',
      },
    ],
  },
  {
    id: 'content-production',
    title: 'Content Production',
    intro: 'We create visual content that tells your story with clarity and character, giving your brand a steady supply of engaging material.',
    imageAlt: 'Editorial portrait of a vendor framed by traditional calligraphy',
    video: process.env.NODE_ENV === 'development'
      ? '/videos/content-production-local.mp4'
      : 'https://wwvcalymfer9lot8.public.blob.vercel-storage.com/high-res-content%20prod.mp4',
    details: [
      {
        title: 'Content Planning & Direction',
        description: 'We establish the story, visual direction and deliverables for a production, aligning the creative approach with your audience and communication goals.',
      },
      {
        title: 'Photography & Video Production',
        description: 'We develop photography and video concepts for campaigns, social channels and brand stories, with a focus on composition, atmosphere and purposeful imagery.',
      },
      {
        title: 'Motion & Social Content',
        description: 'We design motion graphics and short-form content for digital platforms, adapting each piece to the rhythm and requirements of its channel.',
      },
    ],
  },
  {
    id: 'marketing-design',
    title: 'Marketing Design',
    intro: 'We design purposeful marketing materials that keep your business communicating clearly and consistently across print and digital channels.',
    imageAlt: 'Holland America Line Alaska campaign on a large outdoor billboard',
    details: [
      {
        title: 'Digital Graphics & Templates',
        description: 'We create graphics and reusable templates for social posts, email and digital campaigns, helping your team produce consistent materials with ease.',
      },
      {
        title: 'Print & Presentation Design',
        description: 'We design brochures, flyers, presentations and other marketing materials with thoughtful typography, clear hierarchy and production-ready files.',
      },
      {
        title: 'Event & Environmental Branding',
        description: 'We extend your identity to signage, displays and event materials, creating a cohesive presence across physical spaces and promotional touchpoints.',
      },
    ],
  },
]

export default function ServicesPage() {
  return (
    <main id="top">
      <SiteHeader />
      <section className="projects-hero services-hero">
        <h1>Services</h1>
        <p>Discover the creative capabilities and expertise we<br className="desktop-break" /> bring to help your business move forward.</p>
      </section>

      {services.map((service, index) => (
        <section key={service.id} id={service.id} className="service-detail">
          <div className="service-detail-media">
            {service.video ? (
              <LoopingVideo
                src={service.video}
                poster="/images/video-posters/services-content-production.webp"
                label="Content Production video"
                defer
                soundControl
              />
            ) : (
              <Image
                src={`/images/services/${service.id}.webp`}
                alt={service.imageAlt}
                fill
                priority={index === 0}
                sizes="100vw"
              />
            )}
          </div>
          <div className="service-detail-content">
            <h2>{service.id === 'marketing-design' ? <>Marketing<br />Design</> : service.title}</h2>
            <div className="service-detail-copy">
              <p className="service-detail-intro">{service.intro}</p>
              <div className="service-detail-list">
                {service.details.map((detail) => (
                  <article key={detail.title}>
                    <h3>{detail.title}</h3>
                    <p>{detail.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      <ContactSection />
      <SiteFooter />
    </main>
  )
}
