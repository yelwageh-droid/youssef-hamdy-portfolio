import { useState } from 'react'
import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react'

const whatsappNumber = '201554310090'

function ContactUs() {
  const [formError, setFormError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = formData.get('name')?.toString().trim()
    const email = formData.get('email')?.toString().trim()
    const message = formData.get('message')?.toString().trim()

    if (!name || !email || !message) {
      setFormError('Please complete each field before sending.')
      return
    }

    setFormError('')
    const text = `Hello Yousef, I'm ${name} (${email}).\n\n${message}`
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <section className="bg-slate-50 py-20 sm:py-24" id="contact">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="reveal-on-scroll">
          <p className="section-kicker">Contact</p>
          <h2 className="section-title mt-3">Have a project in mind?</h2>
          <p className="mt-5 max-w-md leading-7 text-slate-600">Send a note and it will open as a ready-to-send WhatsApp message.</p>
          <a className="mt-8 inline-flex items-center gap-3 text-slate-700 transition hover:text-blue-700" href={`https://wa.me/${whatsappNumber}`} rel="noreferrer" target="_blank">
            <span className="flex size-11 items-center justify-center rounded-md bg-emerald-100 text-emerald-700"><Phone aria-hidden="true" size={18} /></span>
            <span>
              <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">WhatsApp</span>
              <span className="mt-1 block font-bold">+20 155 431 0090</span>
            </span>
            <ArrowUpRight aria-hidden="true" size={17} />
          </a>
          <a className="mt-5 inline-flex items-center gap-3 text-slate-700 transition hover:text-blue-700" href="mailto:yousef.hamdy.ee@outlook.com">
            <span className="flex size-11 items-center justify-center rounded-md bg-blue-50 text-blue-700"><Mail aria-hidden="true" size={18} /></span>
            <span>
              <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">Email</span>
              <span className="mt-1 block font-bold">yousef.hamdy.ee@outlook.com</span>
            </span>
            <ArrowUpRight aria-hidden="true" size={17} />
          </a>
        </div>
        <form className="reveal-on-scroll space-y-5" onSubmit={handleSubmit}>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-sm font-semibold text-slate-700">
              Your name
              <input autoComplete="name" className="mt-2 block w-full rounded-md border border-slate-200 bg-white px-3.5 py-3 font-normal outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100" name="name" placeholder="Name" required />
            </label>
            <label className="block text-sm font-semibold text-slate-700">
              Email address
              <input autoComplete="email" className="mt-2 block w-full rounded-md border border-slate-200 bg-white px-3.5 py-3 font-normal outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100" name="email" placeholder="you@example.com" required type="email" />
            </label>
          </div>
          <label className="block text-sm font-semibold text-slate-700">
            Message
            <textarea className="mt-2 block min-h-36 w-full resize-y rounded-md border border-slate-200 bg-white px-3.5 py-3 font-normal outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100" name="message" placeholder="Tell me a little about what you have in mind..." required />
          </label>
          {formError && <p className="text-sm font-medium text-red-600" role="alert">{formError}</p>}
          <button className="inline-flex items-center gap-2 rounded-md bg-emerald-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-700" type="submit">
            <MessageCircle aria-hidden="true" size={17} /> Send via WhatsApp <ArrowUpRight aria-hidden="true" size={16} />
          </button>
        </form>
      </div>
    </section>
  )
}

export default ContactUs