import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { education } from '../data/resumeData'

export default function Education() {
  return (
    <section id="education" className="py-24 px-6 max-w-5xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-4xl font-bold text-white mb-10"
      >
        Education & <span className="text-gradient">Certifications</span>
      </motion.h2>

      <div className="space-y-4">
        {education.map((e, i) => (
          <motion.div
            key={e.school + e.degree}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="glass rounded-xl p-5 flex items-start gap-4"
          >
            <GraduationCap className="text-accent flex-shrink-0 mt-1" size={22} />
            <div className="flex-1 flex flex-col md:flex-row md:items-center md:justify-between gap-1">
              <div>
                <h3 className="text-white font-medium">{e.school}</h3>
                <p className="text-muted text-sm">{e.degree}</p>
              </div>
              <div className="text-right">
                <p className="font-mono text-sm text-accent">{e.period}</p>
                {e.detail && <p className="text-muted text-xs">{e.detail}</p>}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
