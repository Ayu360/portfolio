import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Send } from 'lucide-react'
import GithubIcon from './icons/GithubIcon'
import LinkedinIcon from './icons/LinkedinIcon'
import { profile } from '../data/resumeData'

// In local dev, points to the Express server (VITE_API_URL). In production (Netlify),
// falls back to the bundled serverless function at /.netlify/functions/contact.
const CONTACT_ENDPOINT = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL}/api/contact`
  : '/.netlify/functions/contact'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Request failed')
      setStatus('success')
      setForm({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="py-24 px-6 max-w-4xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-4xl font-bold text-white mb-4"
      >
        Get in <span className="text-gradient">Touch</span>
      </motion.h2>
      <p className="text-muted mb-10">
        Have a role or project in mind? I&apos;d love to hear from you.
      </p>

      <div className="grid md:grid-cols-2 gap-10">
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            required
            placeholder="Your name"
            value={form.name}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg bg-surface2 border border-white/10 text-white placeholder-muted focus:outline-none focus:border-accent"
          />
          <input
            type="email"
            name="email"
            required
            placeholder="Your email"
            value={form.email}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg bg-surface2 border border-white/10 text-white placeholder-muted focus:outline-none focus:border-accent"
          />
          <textarea
            name="message"
            required
            rows={5}
            placeholder="Your message"
            value={form.message}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg bg-surface2 border border-white/10 text-white placeholder-muted focus:outline-none focus:border-accent resize-none"
          />
          <button
            type="submit"
            disabled={status === 'sending'}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-ink font-semibold hover:brightness-110 transition disabled:opacity-60"
          >
            <Send size={16} />
            {status === 'sending' ? 'Sending...' : 'Send Message'}
          </button>
          {status === 'success' && (
            <p className="text-emerald-400 text-sm">Message sent! I&apos;ll get back to you soon.</p>
          )}
          {status === 'error' && (
            <p className="text-red-400 text-sm">Something went wrong. Please email me directly.</p>
          )}
        </form>

        <div className="glass rounded-2xl p-6 flex flex-col gap-5 justify-between items-center">
          <div className='flex flex-col gap-5'>
            <a
              href={`mailto:${profile.email}`}
              className="flex items-start gap-3 min-w-0 text-muted hover:text-white transition"
            >
              <Mail className="text-accent shrink-0 mt-0.5" size={20} />
              <span className="break-all">{profile.email}</span>
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-3 min-w-0 text-muted hover:text-white transition"
            >
              <LinkedinIcon className="text-accent shrink-0 mt-0.5" size={20} />
              <span className="break-words">LinkedIn</span>
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-3 min-w-0 text-muted hover:text-white transition"
            >
              <GithubIcon className="text-accent shrink-0 mt-0.5" size={20} />
              <span className="break-words">GitHub</span>
            </a>
          </div>

          <p className="text-muted text-sm border-t border-white/10 pt-4 break-words w-full">
            {profile.location}
          </p>
        </div>
      </div>
    </section>
  )
}
