'use client'

import { useState, type FormEvent } from 'react'
import { ArrowRight } from 'lucide-react'
import { createEmailDraft } from '@/lib/contact-email'

export function ContactPrompt() {
  const [message, setMessage] = useState('')
  const [draft, setDraft] = useState('')

  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const text = message.trim()
    if (!text) {
      const input = event.currentTarget.elements.namedItem('message') as HTMLInputElement
      input.setCustomValidity('Please enter a message.')
      input.reportValidity()
      return
    }
    const href = createEmailDraft('Project enquiry', text)
    setDraft(href)
    window.location.href = href
  }

  return (
    <>
      <form className="contact-prompt" onSubmit={openDraft}>
        <label className="sr-only" htmlFor="contact-prompt-message">Tell us about it</label>
        <input
          id="contact-prompt-message"
          name="message"
          value={message}
          onChange={(event) => {
            event.target.setCustomValidity('')
            setMessage(event.target.value)
            setDraft('')
          }}
          placeholder="Tell us about it"
          required
          maxLength={2000}
        />
        <button type="submit" aria-label="Open email draft">
          <ArrowRight size={30} />
        </button>
      </form>
      {draft && (
        <p className="contact-prompt-status" role="status">
          Your email draft is ready. <a href={draft}>Open it again</a> if your email app didn&apos;t open.
        </p>
      )}
    </>
  )
}
