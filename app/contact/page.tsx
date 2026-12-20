import type { Metadata } from 'next'
import Image from 'next/image'
import { SiteHeader } from '@/components/site-header'
import { ContactForm } from '@/components/contact-form'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
  title: 'Contact — Hega Studios',
  description: 'Get in touch with Hega Studios about your next creative project.',
}

export default function ContactPage() {
  return (
    <main id="top">
      <SiteHeader />
      <section className="contact-layout" id="contact">
        <div className="contact-photo">
          <Image
            src="/images/contact/handshake.webp"
            alt="Business partners shaking hands"
            fill
            priority
            sizes="(max-width: 800px) 100vw, 50vw"
          />
        </div>
        <div className="contact-form-panel">
          <h1>Let&apos;s<br />Talk</h1>
          <ContactForm />
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
