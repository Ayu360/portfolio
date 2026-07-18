import { useState } from 'react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import { caseStudies } from '../data/resumeData'

function CacheBarChart({ before, after }) {
  return (
    <div className="flex items-end gap-8 h-32 mt-4">
      <div className="flex flex-col items-center gap-2">
        <div
          className="w-14 bg-white/15 rounded-t-md"
          style={{ height: `${before}%` }}
        />
        <span className="text-xs text-muted">{before}% before</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <div
          className="w-14 bg-gradient-to-t from-accent to-accent2 rounded-t-md"
          style={{ height: `${after}%` }}
        />
        <span className="text-xs text-accent">{after}% after</span>
      </div>
    </div>
  )
}

export default function CaseStudies() {
  const [active, setActive] = useState(null)

  return (
    <section id="case-studies" className="py-24 px-6 max-w-5xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-4xl font-bold text-white mb-10"
      >
        Case <span className="text-gradient">Studies</span>
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-6">
        {caseStudies.map((cs, i) => (
          <motion.button
            key={cs.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            onClick={() => setActive(cs)}
            className="text-left glass rounded-2xl p-6 hover:border-accent/40 border border-transparent transition"
          >
            <span className="text-xs font-mono text-accent">{cs.tag}</span>
            <h3 className="text-white font-semibold text-lg mt-2 mb-2">{cs.title}</h3>
            <p className="text-muted text-sm leading-relaxed">{cs.summary}</p>
            {cs.before && <CacheBarChart before={cs.before} after={cs.after} />}
          </motion.button>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-6"
          onClick={() => setActive(null)}
        >
          <div
            className="glass rounded-2xl p-8 max-w-lg w-full max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className="text-xs font-mono text-accent">{active.tag}</span>
                <h3 className="text-white font-semibold text-xl mt-1">{active.title}</h3>
              </div>
              <button onClick={() => setActive(null)} className="text-muted hover:text-white">
                <X size={20} />
              </button>
            </div>
            {active.before && <CacheBarChart before={active.before} after={active.after} />}
            <ul className="space-y-3 mt-6">
              {active.details.map((d, i) => (
                <li key={i} className="text-muted text-sm leading-relaxed flex gap-2">
                  <span className="text-accent mt-1">▸</span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  )
}
