'use client'

import { useState, type FormEvent } from 'react'
import { createEmailDraft } from '@/lib/contact-email'

export function ContactForm() {
  const [draft, setDraft] = useState('')

  function prepareMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()
    if (!name || !message) {
      const field = event.currentTarget.elements.namedItem(!name ? 'name' : 'message') as HTMLInputElement | HTMLTextAreaElement
      field.setCustomValidity('Please complete this field.')
      field.reportValidity()
      return
    }

    const href = createEmailDraft(
      `Project enquiry from ${name}`,
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    )
    setDraft(href)
    window.location.href = href
  }

  return (
    <form className="contact-form" onSubmit={prepareMessage}>
      <div className="contact-form-row">
        <label>
          <span>(Name)</span>
          <input name="name" placeholder="First Name" autoComplete="given-name" required maxLength={100} onChange={(event) => event.target.setCustomValidity('')} />
        </label>
        <label>
          <span>(Email)</span>
          <input name="email" type="email" placeholder="Email Address" autoComplete="email" required maxLength={254} />
        </label>
      </div>
      <label className="contact-message-label">
        <span className="sr-only">Your message</span>
        <textarea name="message" placeholder="Your Message" required maxLength={5000} onChange={(event) => event.target.setCustomValidity('')} />
      </label>
      <button type="submit">Send Message</button>
      {draft && (
        <p className="contact-form-status" role="status">
          Your email draft is ready. <a href={draft}>Open it again</a> if your email app didn&apos;t open.
        </p>
      )}
    </form>
  )
}
