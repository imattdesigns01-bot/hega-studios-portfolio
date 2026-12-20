import { ContactPrompt } from '@/components/contact-prompt'

export function ContactSection() {
  return (
    <section className="contact" id="contact">
      <p className="eyebrow">Your next chapter starts here</p>
      <h2>Got something<br />good in mind?</h2>
      <p>Have a project on the horizon, a challenge to solve<br className="desktop-break" /> or simply an idea you&apos;d like to explore?</p>
      <ContactPrompt />
    </section>
  )
}
