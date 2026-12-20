import type { Metadata } from 'next'
import Image from 'next/image'
import { SiteHeader } from '@/components/site-header'
import { ContactSection } from '@/components/contact-section'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
  title: 'About Hega — Hega Studios',
  description: 'Meet the creative team behind Hega Studios and the businesses we work alongside.',
}

const team = [
  { name: 'Abiodun Ageh', image: 'abiodun', role: 'Creative Director & CEO' },
  { name: 'Kayode Onafowora', image: 'kayode', role: 'Art Director' },
  { name: 'Mofiyin Jibowo', image: 'mofiyin', role: 'Client Experience Manager' },
  { name: 'Olateju Whales', image: 'olateju', role: 'Art Director' },
  { name: 'Matthew Asokere', image: 'matthew', role: 'Brand & Motion Designer' },
  { name: 'King Elisha', image: 'elisha', role: 'Brand Designer' },
]

const clients = [
  { name: 'Slide', image: 'slide', className: 'client-logo-slide' },
  { name: "Henry's", image: 'henrys', className: 'client-logo-henrys' },
  { name: 'SeatGeek', image: 'seatgeek', className: 'client-logo-seatgeek' },
  { name: 'Holland America', image: 'holland-america', className: 'client-logo-holland' },
]

export default function AboutPage() {
  return (
    <main id="top">
      <SiteHeader />
      <section className="projects-hero about-hero">
        <h1>About Hega</h1>
        <p>The creative production partner for daring<br className="desktop-break" /> businesses.</p>
      </section>

      <div className="about-banner">
        <Image src="/images/about/waves.webp" alt="Abstract monochrome sculptural waves" fill priority sizes="100vw" />
      </div>

      <section className="about-intro">
        <h2>About us</h2>
        <p>
          We work alongside ambitious businesses to shape ideas, solve challenges and bring
          meaningful work to life. From the first spark to final execution, we combine
          creativity, strategy and technology to make things happen.
        </p>
      </section>

      <section className="about-team" aria-labelledby="team-heading">
        <div className="about-section-heading">
          <h2 id="team-heading">Meet the people who<br className="desktop-break" /> keep great ideas moving.</h2>
        </div>
        <div className="about-team-grid">
          {team.map((person) => (
            <article className="about-team-card" key={person.image}>
              <div className="about-team-photo">
                <Image
                  src={`/images/about/${person.image}.webp`}
                  alt={person.name}
                  fill
                  sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
                />
              </div>
              <div className="about-team-caption">
                <h3>{person.name.split(' ').map((part) => <span key={part}>{part}</span>)}</h3>
                <p>{person.role}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-clients">
        <h2>Trusted by ambitious<br className="desktop-break" /> businesses</h2>
        <div className="about-client-logos">
          {clients.map((client) => (
            <img key={client.image} src={`/images/clients/${client.image}.png`} alt={client.name} />
          ))}
        </div>
      </section>

      <ContactSection />
      <SiteFooter />
    </main>
  )
}
