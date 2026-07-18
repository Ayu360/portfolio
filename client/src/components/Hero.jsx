import { motion } from 'framer-motion'
import { Mail, Download } from 'lucide-react'
import GithubIcon from './icons/GithubIcon'
import LinkedinIcon from './icons/LinkedinIcon'
import { profile, heroStats, resumes } from '../data/resumeData'

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-24"
    >
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-blob" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-accent2/20 rounded-full blur-3xl animate-blob" style={{ animationDelay: '2s' }} />
      </div>

      <div className="max-w-4xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-mono text-accent text-sm mb-4 tracking-wide"
        >
          Hi, I&apos;m
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-extrabold text-white mb-4"
        >
          {profile.name}
        </motion.h1>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl md:text-2xl text-gradient font-semibold mb-6"
        >
          {profile.title}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-muted max-w-2xl mx-auto mb-8"
        >
          {profile.tagline} Based in {profile.location}.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-12"
        >
          <a
            href="#contact"
            className="px-6 py-3 rounded-full bg-accent text-ink font-semibold hover:brightness-110 transition"
          >
            Get in touch
          </a>
          {resumes.map((r) => (
            <a
              key={r.file}
              href={r.file}
              download
              className="flex items-center gap-2 px-6 py-3 rounded-full border border-white/15 text-white hover:border-accent transition"
            >
              <Download size={16} /> {r.label}
            </a>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex items-center justify-center gap-6 mb-16 text-muted"
        >
          <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-white transition">
            <GithubIcon size={22} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-white transition">
            <LinkedinIcon size={22} />
          </a>
          <a href={`mailto:${profile.email}`} className="hover:text-white transition">
            <Mail size={22} />
          </a>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {heroStats.map((s, i) => {
            return (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
                className="glass rounded-xl p-4"
              >

                {
                  s?.type === 'link' ?
                    <a href={s.href} target="_blank" rel="noreferrer" className="hover:text-white transition">
                      <div className="text-2xl font-bold text-gradient">{s.value}</div>
                      <div className="text-xs text-muted mt-1">{s.label}</div>
                    </a> :
                    <>
                      <div className="text-2xl font-bold text-gradient">{s.value}</div>
                      <div className="text-xs text-muted mt-1">{s.label}</div>
                    </>
                }
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
