import { motion } from 'framer-motion'
import { Server, ShieldCheck, Zap } from 'lucide-react'
import { about } from '../data/resumeData'

const pillars = [
  {
    icon: Server,
    title: 'Backend Engineering',
    desc: '50+ REST APIs, payment systems, notification platforms, and product catalog services shipped to production.',
  },
  {
    icon: ShieldCheck,
    title: 'Site Reliability',
    desc: 'Own the infrastructure behind the code — autoscaling, monitoring, incident response, and security.',
  },
  {
    icon: Zap,
    title: 'Frontend Engineering',
    desc: 'Building responsive and user-friendly web applications using React, Next.js, and Tailwind CSS.',
  },
]

export default function About() {
  return (
    <section id="about" className="py-24 px-6 max-w-5xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-4xl font-bold text-white mb-6"
      >
        About <span className="text-gradient">Me</span>
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-muted text-lg leading-relaxed mb-12 max-w-full"
      >
        {about}
      </motion.p>

      <div className="grid md:grid-cols-3 gap-6">
        {pillars.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 * i }}
            className="glass rounded-2xl p-6"
          >
            <p.icon className="text-accent mb-4" size={28} />
            <h3 className="text-white font-semibold text-lg mb-2">{p.title}</h3>
            <p className="text-muted text-sm leading-relaxed">{p.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
