import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { ContactSection } from '@/components/contact-section'
import { SiteFooter } from '@/components/site-footer'
import { LoopingVideo, Showreel } from '@/components/showreel'

const landingContentReelSrc = process.env.NODE_ENV === 'development'
  ? '/videos/landing-services-reel-local.mp4'
  : 'https://wwvcalymfer9lot8.public.blob.vercel-storage.com/Landing%20Page%20Services%20Reel%20-%20New.mp4'

const work = [
  { title: 'Slide', year: '2025', src: '/images/work-slide.jpg', alt: 'Purple woven cloth tag embroidered with the Slide logo', position: '50% 50%', href: '/projects/slide' },
  { title: 'Slide Nation', year: '2026', src: '/images/slide-nation/12.webp', alt: 'Slide Nation Expansion Tour billboard', position: '50% 50%', href: '/projects/slide-nation' },
  { title: 'The Gift of Lasting Moments', year: '2026', src: '/images/work-henrys-camera.jpg', alt: 'Henry’s holiday campaign citylight poster mockup — The Gift of Lasting Moments', position: '50% 50%', href: '/projects/henrys-camera' },
  { title: "Henry's Black Friday", year: '2026', src: '/images/henrys-black-friday/hero.webp', alt: "Henry's Black Friday billboard campaign", position: '50% 50%', href: '/projects/henrys-black-friday' },
  { title: "Henry's Boxing Week Sale", year: '2026', src: '/images/henrys-boxing-week/phone-in-jeans.webp', alt: "Henry's Boxing Week offer displayed on a phone in a jacket pocket", position: '50% 50%', href: '/projects/henrys-boxing-week' },
  { title: 'Dgytal', year: '2024', src: '/images/dgytal/portfolio.webp', alt: 'Dgytal Portfolio book on an orange textured surface', position: '50% 50%', href: '/projects/dgytal' },
  { title: 'Holland America', year: '2024', src: '/images/work-holland-america.jpg', alt: 'Traveler relaxing in a beach chair draped with a Holland America Line towel facing a cruise ship', position: '50% 55%', href: '/projects/holland-america' },
  { title: "Bee's Treats Xmas Ad", year: '2025', src: '/images/work-bees-treats.gif', alt: "Bee's Treats Christmas campaign, featuring holiday baking and family moments", position: '50% 50%', href: '/projects/bees-treats' },
  { title: 'Asha Yassin Interview', year: '2025', src: '/images/work-asha-yassin.gif', alt: 'Asha Yassin speaking in an interview at Kadri Psychology', position: '50% 50%', href: '/projects/asha-yassin' },
]

const services = [
  { id: 'brand-development', title: 'Brand Development', text: 'Building distinctive brand identities and visual systems that give businesses a clear, consistent and recognisable presence.', skills: ['Visual Identity', 'Design Systems', 'Brand Guidelines', 'Corporate Communications'], src: '/images/slide/brand-guide.jpg', alt: 'Slide brand guidelines compilation showing logo, color palette, typography, and photography rules', position: '50% 50%' },
  { id: 'campaigns', title: 'Campaigns & Advertising', text: 'Developing creative concepts and campaigns that bring marketing ideas to life and help businesses connect with their audiences.', skills: ['Creative Direction', 'Seasonal Campaigns', 'Campaign Concepts', 'Launches and Advertising'], src: '/images/service-campaigns.jpg', alt: 'Person browsing the Henry’s Cyber Monday campaign website on a laptop', position: '50% 35%' },
  { id: 'content-production', title: 'Content Production', text: 'Creating engaging visual content that helps businesses tell their stories, communicate ideas and stay connected with their audiences.', skills: ['Social Content', 'Photography', 'Motion Graphics', 'Video Production'], src: '/images/service-content-production.jpg', alt: 'Editorial portrait of a vendor framed by traditional calligraphy scrolls', position: '50% 22%' },
  { id: 'marketing-design', title: 'Marketing Design', text: 'Designing purposeful marketing materials that keep businesses communicating consistently across different channels and touchpoints.', skills: ['Digital Graphics', 'Presentations', 'Print Design', 'Event Branding'], src: '/images/service-marketing-design.jpg', alt: 'Hand holding a smartphone displaying a Dgytal Inc. Instagram marketing post on an orange background', position: '50% 50%' },
]

const quotes = [
  {
    text: 'I had the pleasure of working with Hega Studios for nearly two years as Art Director at HAL. Collaborating remotely from the UK and later Canada, while most of our team was in Seattle, Hega Studios proved to be an intuitive, communicative, and very talented addition to our full-time freelance design team.',
    name: 'DJ Baker',
    role: 'Senior Manager',
    company: 'Holland America Line',
  },
  {
    text: 'Hega Studios was a great asset to our team. The studio worked across multiple brands at once and delivered effective designs for campaigns and projects. I wouldn’t hesitate to work with them again.',
    name: 'Katarina Westwood',
    role: 'Digital Marketing Manager',
    company: 'University of Warwick',
  },
  {
    text: 'The Hega Studios team brings a wide range of talent and strong execution. Having them on the team for over two years was a great plus in shaping the next phase of innovation at Travelbeta. Their ability to wear many hats makes the studio stand out. Highly recommendable if you need to get the job done!',
    name: 'Ebere Udochukwu',
    role: 'COO',
    company: 'Travelbeta',
  },
  {
    text: 'It’s rare to come across a creative studio like Hega Studios. We had the pleasure of working with the studio for almost a year at Isobar. The team’s dedication and approach to work are impeccable.',
    name: 'Chibuzor Chukwueke',
    role: 'Senior Account Manager',
    company: 'Isobar',
  },
  {
    text: 'Hega Studios is excellent at digital product design and branding. The team is well organized, diligent, and quick to learn. These qualities were critical when developing the new Travelbeta website. It was a pleasure to work with them.',
    name: 'Johnbosco Eme-Okafor',
    role: 'CTO',
    company: 'Travelbeta',
  },
]

function ServiceTitle({ title }: { title: string }) {
  const split = title.lastIndexOf(' ')
  return <>{title.slice(0, split)}<br />{title.slice(split + 1)}</>
}

function Photo({ src, alt, className = '', position = '50% 50%', sizes = '(max-width: 700px) 100vw, 50vw', priority = false }: { src: string; alt: string; className?: string; position?: string; sizes?: string; priority?: boolean }) {
  return <Image className={className} src={src} alt={alt} fill sizes={sizes} priority={priority} style={{ objectPosition: position }} />
}

export function HegaLanding() {
  return (
    <main id="top">
      <SiteHeader />

      <section className="hero">
        <Photo src="/images/hero-backdrop.jpg" alt="" className="hero-backdrop-img" sizes="100vw" priority />
        <div className="hero-backdrop" aria-hidden="true" />
        <div className="hero-copy">
          <h1>
            <span className="hero-title-line">
              <span className="hero-title-word">Good</span>{' '}
              <span className="hero-title-word">ideas</span>{' '}
              <span className="hero-title-word">deserve</span>
            </span>{' '}
            <span className="hero-title-line">
              <span className="hero-title-word">great</span>{' '}
              <span className="hero-title-word">execution.</span>
            </span>
          </h1>
          <p className="hero-intro">
            <span className="hero-intro-line">We turn business ambitions into thoughtful brands, compelling</span>
            <br className="desktop-break" />{' '}
            <span className="hero-intro-line">campaigns and digital experiences that connect with people.</span>
          </p>
          <a className="light-button" href="/contact">See how we can help</a>
        </div>
      </section>

      <Showreel />

      <section className="approach" id="approach">
        <div className="approach-art"><Photo src="/images/approach-waves.jpg" alt="Abstract sculptural black and white waves" /></div>
        <div className="approach-copy">
          <h2>Creativity with<br />a clear purpose.</h2>
          <p>Every business has a story to tell and goals to achieve. We help bring them together through thoughtful branding, strategic design and creative solutions built around your business.</p>
          <div className="client-list">
            <span className="eyebrow">Our clients</span>
            <div className="client-logos">
              <img src="/images/clients/slide.png" alt="Slide" className="client-logo-slide" />
              <img src="/images/clients/henrys.png" alt="Henry's" className="client-logo-henrys" />
              <img src="/images/clients/seatgeek.png" alt="SeatGeek" className="client-logo-seatgeek" />
              <img src="/images/clients/holland-america.png" alt="Holland America" className="client-logo-holland" />
            </div>
          </div>
        </div>
      </section>

      <section className="work-section" id="work">
        <div className="section-heading"><div><h2>Selected works</h2><p className="section-sub">Explore a selection of our recent work, creative<br className="desktop-break" /> collaborations and the ideas we&apos;ve brought to life.</p></div><Link className="see-all" href="/projects">See all <ArrowRight size={15} /></Link></div>
        <div className="work-grid">{work.map((item) => <Link href={item.href} className="work-card" key={item.title}><div className="work-image"><Photo src={item.src} alt={item.alt} position={item.position} /></div><div className="work-meta"><h3>{item.title}</h3><span>({item.year})</span></div></Link>)}</div>
      </section>

      <section className="services-section" id="services">
        <div className="section-heading"><div><h2>Our services</h2><p className="section-sub">Discover the creative capabilities and expertise we<br className="desktop-break" /> bring to help your business move forward.</p></div></div>
        <div className="service-grid">{services.map((service) => <article className="service-card" key={service.title}><div className="service-image">{service.id === 'content-production' ? <LoopingVideo src={landingContentReelSrc} poster="/images/video-posters/content-production-reel.webp" label="Content Production reel" defer /> : <Photo src={service.src} alt={service.alt} position={service.position} />}</div><div className="service-copy"><h3><Link href={`/services#${service.id}`}><ServiceTitle title={service.title} /></Link></h3><p>{service.text}</p><ul>{service.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul></div></article>)}</div>
      </section>

      <section className="testimonials" id="testimonials">
        <div className="section-heading"><div><h2>Great work.<br />Great words.</h2><p className="section-sub">Our work is only part of the story. Here&apos;s what the<br className="desktop-break" /> people we&apos;ve worked with have to say.</p></div></div>
        <div className="quote-grid">{quotes.map(({ text, name, role, company }) => <article className="quote-card" key={name}><span className="quote-mark">“</span><p>{text}</p><div className="quote-person"><div><b>{name}</b><small>{role} · {company}</small></div></div></article>)}</div>
      </section>

      <ContactSection />

      <SiteFooter />
    </main>
  )
}
