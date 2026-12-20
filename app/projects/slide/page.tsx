import type { Metadata } from 'next'
import Image from 'next/image'
import { SiteHeader } from '@/components/site-header'
import { ContactSection } from '@/components/contact-section'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
  title: 'Slide Home Insurance — Hega Studios',
  description:
    'A refreshed visual identity system, marketing collateral, and out-of-home campaign for Slide Home Insurance.',
}

export default function SlideCaseStudyPage() {
  return (
    <main id="top">
      <SiteHeader />

      {/* Case Study Hero */}
      <section className="case-hero">
        <h1>Slide Home Insurance</h1>
        <p className="case-subtitle">Your insurance. Your terms.</p>
        <div className="case-meta">
          <div>
            <span>Project Type</span>
            <b>Brand Identity</b>
          </div>
          <div>
            <span>Year</span>
            <b>2025</b>
          </div>
          <div>
            <span>Role</span>
            <b>Brand Development &amp; Campaigns</b>
          </div>
        </div>
      </section>

      {/* Hero Visual — placeholder for future video/GIF animation */}
      <section className="case-media case-media--wide" aria-label="Slide rebrand introduction">
        <Image
          src="/images/slide/meet-new-look.jpg"
          alt="Meet our new look banner on a purple gradient background"
          fill
          priority
          sizes="100vw"
        />
      </section>

      {/* About Section */}
      <section className="case-about">
        <div className="case-about-label">
          <span>About</span>
        </div>
        <div className="case-about-copy">
          <p className="case-about-lead">
            Slide sought a fresh look and feel for their brand and marketing assets to align with
            their premium positioning while achieving brand consistency across digital and print
            platforms.
          </p>
          <p className="case-about-body">
            We partnered with Slide to build a cohesive visual language covering their app icon,
            brand guidelines, iconography, social templates, onboarding packaging, merchandise,
            print collateral, and out-of-home campaigns. Every touchpoint was crafted to feel
            modern, confident, and unmistakably Slide.
          </p>
        </div>
      </section>

      {/* Showcase Bands */}
      <section className="case-gallery" aria-label="Slide project showcase">
        {/* 50/50: App Icon & Tote Bag */}
        <div className="case-grid-2">
          <div className="case-media case-media--square">
            <Image
              src="/images/slide/app-icon.jpg"
              alt="Smartphone home screen showing the Slide purple app icon"
              fill
              sizes="(max-width: 700px) 100vw, 50vw"
            />
          </div>
          <div className="case-media case-media--square">
            <Image
              src="/images/showreel-slide.jpg"
              alt="Person carrying a purple Slide branded tote bag while holding headphones"
              fill
              sizes="(max-width: 700px) 100vw, 50vw"
            />
          </div>
        </div>

        {/* Full-bleed: Brand Guidelines Grid */}
        <div className="case-media case-media--wide">
          <Image
            src="/images/slide/brand-guide.jpg"
            alt="Slide brand guidelines compilation showing logo, color palette, typography, and photography rules"
            fill
            sizes="100vw"
          />
        </div>

        {/* 50/50: Covered Couple & Welcome Box */}
        <div className="case-grid-2">
          <div className="case-media case-media--square">
            <Image
              src="/images/slide/covered-couple.jpg"
              alt="Couple on a sofa looking at a laptop with a Covered checkmark overlay"
              fill
              sizes="(max-width: 700px) 100vw, 50vw"
            />
          </div>
          <div className="case-media case-media--square">
            <Image
              src="/images/slide/welcome-box.jpg"
              alt="Slide onboarding box reading Hello Slider, Welcome to the Team!"
              fill
              sizes="(max-width: 700px) 100vw, 50vw"
            />
          </div>
        </div>

        {/* Motion placeholder: Purple Toggle Banner (future video/GIF animation) */}
        <div className="case-toggle-band" aria-label="Slide animated toggle motif placeholder">
          <div className="case-toggle-track">
            <span className="case-toggle-thumb" />
          </div>
        </div>

        {/* Full-bleed: Support Representative */}
        <div className="case-media case-media--wide">
          <Image
            src="/images/slide/support-rep.jpg"
            alt="Slide support representative wearing a headset and Slide t-shirt in front of a patterned purple wall"
            fill
            sizes="100vw"
            style={{ objectPosition: '50% 25%' }}
          />
        </div>

        {/* Full-bleed: Social Templates / Guidelines — placeholder for future motion */}
        <div className="case-media case-media--wide">
          <Image
            src="/images/slide/social-templates.jpg"
            alt="Wireframes and completed social media post templates for Slide Home Insurance"
            fill
            sizes="100vw"
          />
        </div>

        {/* 2x2 Grid: Mobile, Aerial Homes, Flyer, Icons */}
        <div className="case-grid-2">
          <div className="case-media case-media--tile">
            <Image
              src="/images/slide/phone-hand.jpg"
              alt="Hand holding a smartphone displaying the purple Slide splash screen"
              fill
              sizes="(max-width: 700px) 100vw, 50vw"
            />
          </div>
          <div className="case-media case-media--tile">
            <Image
              src="/images/slide/aerial-homes.jpg"
              alt="Aerial view of a suburban neighborhood representing home insurance coverage"
              fill
              sizes="(max-width: 700px) 100vw, 50vw"
            />
          </div>
          <div className="case-media case-media--tile">
            <Image
              src="/images/slide/flyer.jpg"
              alt="Slide Utility Line Expense Coverage flyer resting on a sunlit wooden table"
              fill
              sizes="(max-width: 700px) 100vw, 50vw"
            />
          </div>
          <div className="case-media case-media--tile">
            <Image
              src="/images/slide/icons-grid.jpg"
              alt="Grid of custom purple duotone icons designed for Slide Home Insurance"
              fill
              sizes="(max-width: 700px) 100vw, 50vw"
            />
          </div>
        </div>

        {/* Full-bleed: Slide Shows Up — placeholder for future video/GIF animation */}
        <div className="case-media case-media--wide">
          <Image
            src="/images/slide/shows-up.jpg"
            alt="Slide Shows Up slogan paired with the Slide toggle icon"
            fill
            sizes="100vw"
          />
        </div>

        {/* 50/50: Stickers & Stronger Together T-Shirt */}
        <div className="case-grid-2">
          <div className="case-media case-media--square">
            <Image
              src="/images/slide/stickers.jpg"
              alt="Collection of Slide brand stickers on a dark purple background"
              fill
              sizes="(max-width: 700px) 100vw, 50vw"
            />
          </div>
          <div className="case-media case-media--square">
            <Image
              src="/images/slide/tshirt.jpg"
              alt="Cream t-shirt illustrated with Stronger Together, Slide It Forward artwork"
              fill
              sizes="(max-width: 700px) 100vw, 50vw"
            />
          </div>
        </div>

        {/* Full-bleed: Coastal House */}
        <div className="case-media case-media--landscape">
          <Image
            src="/images/slide/coastal-house.jpg"
            alt="Coastal home overlooking the ocean beneath a clear blue sky"
            fill
            sizes="100vw"
            style={{ objectPosition: '50% 60%' }}
          />
        </div>

        {/* Full-bleed: Wide Billboard */}
        <div className="case-media case-media--landscape">
          <Image
            src="/images/slide/billboard-wide.jpg"
            alt="Outdoor wide billboard reading Protection that moves with you"
            fill
            sizes="100vw"
          />
        </div>

        {/* Full-bleed: Bus Station Poster */}
        <div className="case-media case-media--landscape">
          <Image
            src="/images/slide/bus-station.jpg"
            alt="Bus shelter poster reading Relax, Slide got you covered"
            fill
            sizes="100vw"
          />
        </div>

        {/* Full-bleed: South Carolina Billboard */}
        <div className="case-media case-media--landscape">
          <Image
            src="/images/slide/billboard-sc.jpg"
            alt="Highway billboard announcing South Carolina, Meet Slide"
            fill
            sizes="100vw"
          />
        </div>

        {/* Full-bleed: Tradeshow Booth Backdrop */}
        <div className="case-media case-media--wide">
          <Image
            src="/images/slide/tradeshow.jpg"
            alt="Slide tradeshow backdrop displaying Your insurance. Your terms."
            fill
            sizes="100vw"
          />
        </div>

        {/* Full-bleed Closing Visual — placeholder for future video/GIF animation */}
        <div className="case-closing">
          <Image
            src="/images/slide/more-than-coverage.jpg"
            alt="Customer support team members smiling while assisting clients"
            fill
            sizes="100vw"
            style={{ objectPosition: '50% 30%' }}
          />
          <div className="case-closing-scrim" aria-hidden="true" />
          <h2>More than<br />coverage</h2>
        </div>
      </section>

      <ContactSection />

      <SiteFooter />
    </main>
  )
}
