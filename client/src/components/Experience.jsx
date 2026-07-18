import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { experience } from '../data/resumeData'

const tagColors = {
  Backend: 'bg-accent2/15 text-accent2',
  'Cloud & Reliability': 'bg-accent/15 text-accent',
  Automation: 'bg-fuchsia-500/15 text-fuchsia-300',
}

function ExperienceItem({ item, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border border-white/5 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between gap-4 p-4 text-left bg-surface2 hover:bg-surface2/80 transition"
      >
        <div>
          <h4 className="text-white font-medium">{item.title}</h4>
          <div className="flex gap-2 mt-2">
            {item.tags.map((t) => (
              <span key={t} className={`text-xs px-2 py-0.5 rounded-full ${tagColors[t] || 'bg-white/10 text-muted'}`}>
                {t}
              </span>
            ))}
          </div>
        </div>
        <ChevronDown
          size={18}
          className={`text-muted flex-shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <ul className="p-4 pt-2 space-y-2 bg-surface">
          {item.points.map((pt, i) => (
            <li key={i} className="text-muted text-sm leading-relaxed flex gap-2">
              <span className="text-accent mt-1">▸</span>
              <span>{pt}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 max-w-5xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-4xl font-bold text-white mb-10"
      >
        Work <span className="text-gradient">Experience</span>
      </motion.h2>

      <div className="space-y-16">
        {experience.map((exp, expIdx) => (
          <div key={exp.role}>
            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-6 gap-1">
              <div>
                <h3 className="text-xl font-semibold text-white">
                  {exp.role} · {exp.company}
                </h3>
                <p className="text-muted text-sm">{exp.location}</p>
              </div>
              <span className="font-mono text-sm text-accent">{exp.period}</span>
            </div>
            <div className="space-y-3">
              {exp.items.map((item, i) => (
                <ExperienceItem key={item.title} item={item} defaultOpen={expIdx === 0 && i === 0} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
