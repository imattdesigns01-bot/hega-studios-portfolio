export const studioEmail = 'hello@hegastudios.com'

export function createEmailDraft(subject: string, body: string) {
  return `mailto:${studioEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
