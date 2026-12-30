import Image from 'next/image'
import Link from 'next/link'
import { createEmailDraft, studioEmail } from '@/lib/contact-email'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Image
        src="/images/footer-texture.jpg"
        alt=""
        fill
        sizes="100vw"
        className="footer-texture"
        style={{ objectPosition: '50% 100%' }}
      />
      <div className="footer-visual-scrim" aria-hidden="true" />
      <div className="footer-content">
        <div className="footer-visual">
          <img src="/hega-studios-logo.svg" alt="Hega Studios" />
        </div>
        <div className="footer-links">
          <div>
            <span>Company</span>
            <Link href="/">Home</Link>
            <Link href="/projects">Projects</Link>
            <Link href="/services">Services</Link>
            <Link href="/about">About</Link>
          </div>
          <div>
            <span>Learn</span>
            <Link href="/#testimonials">Testimonials</Link>
            <span className="footer-unavailable">Journal · coming soon</span>
            <a href={createEmailDraft('Careers enquiry', '')}>Careers enquiries</a>
          </div>
          <div>
            <span>Contact</span>
            <a href={`mailto:${studioEmail}`}>{studioEmail}</a>
            <Link href="/contact">Contact form</Link>
          </div>
          <div>
            <span>(Socials)</span>
            <a href="https://www.instagram.com/hegastudios?cnvx=MXNmaW1kenpnczBhNQ==" target="_blank" rel="noopener noreferrer">Instagram</a>
            <span className="footer-unavailable">Behance · coming soon</span>
            <span className="footer-unavailable">LinkedIn · coming soon</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>(c) Hega Studios. 2026</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}
