'use client'

import { FormEvent, useState } from 'react'
import { Send } from 'lucide-react'
import { SpamGuardFields } from '@/components/spam-guard-fields'

const fieldClass =
  'rounded-2xl border border-white/15 bg-white/8 px-4 py-3.5 font-normal text-white outline-none transition placeholder:text-teal-50/40 focus:border-sun-soft focus:bg-white/12 focus:ring-4 focus:ring-sun-soft/20'

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('sending')

    const form = event.currentTarget
    const data = new FormData(form)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(data.entries())),
      })

      if (!response.ok) throw new Error('Unable to send message')
      form.reset()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section
      className="relative mx-auto mt-20 max-w-3xl overflow-hidden rounded-[2rem] bg-lake-950 p-8 text-white shadow-2xl shadow-lake-950/30 ring-1 ring-white/10 md:p-12"
      aria-labelledby="contact-heading"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(34rem_18rem_at_0%_0%,rgba(255,122,69,0.30),transparent_70%),radial-gradient(30rem_18rem_at_100%_100%,rgba(20,184,166,0.30),transparent_70%)]"
      />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-teal-400 via-sun-soft to-sun-bright" />
      <div className="relative mb-9">
        <p className="text-xs font-extrabold uppercase tracking-[0.26em] text-sun-soft">Contact us</p>
        <h2 id="contact-heading" className="mt-3 font-display text-3xl font-extrabold tracking-tight md:text-4xl">Have a resource to share?</h2>
        <p className="mt-4 leading-7 text-teal-50/80">Send us a message and it will be delivered to the Ottawa County Recovery Alliance team for review. If approved, please allow 3-5 business days for it to appear on the website.</p>
      </div>

      <form onSubmit={handleSubmit} className="relative grid gap-5">
        <SpamGuardFields />
        <div className="grid gap-5 md:grid-cols-2">
          <label className="grid gap-2 text-sm font-bold" htmlFor="contact-name">
            Name
            <input id="contact-name" name="name" required className={fieldClass} placeholder="Your name" />
          </label>
          <label className="grid gap-2 text-sm font-bold" htmlFor="contact-email">
            Email
            <input id="contact-email" name="email" type="email" required className={fieldClass} placeholder="you@example.com" />
          </label>
        </div>
        <label className="grid gap-2 text-sm font-bold" htmlFor="contact-message">
          Message
          <textarea id="contact-message" name="message" required rows={5} className={`${fieldClass} resize-y`} placeholder="Tell us about the resource or question..." />
        </label>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sun-soft to-sun-bright px-6 py-3.5 font-extrabold text-lake-950 shadow-lg shadow-sun-bright/30 transition hover:-translate-y-0.5 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Send size={18} aria-hidden="true" />
          {status === 'sending' ? 'Sending...' : 'Send message'}
        </button>
        {status === 'success' && <p role="status" className="text-sm text-teal-200">Your message was sent successfully.</p>}
        {status === 'error' && <p role="alert" className="text-sm text-rose-300">We could not send your message. Please try again or email dgardner@ottawacmh.org directly.</p>}
      </form>
    </section>
  )
}
