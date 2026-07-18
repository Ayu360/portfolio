import { motion } from 'framer-motion'
import { skills } from '../data/resumeData'

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 max-w-5xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-4xl font-bold text-white mb-10"
      >
        Technical <span className="text-gradient">Skills</span>
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-6">
        {skills.map((s, i) => (
          <motion.div
            key={s.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="glass rounded-2xl p-6"
          >
            <h3 className="text-white font-semibold mb-3">{s.category}</h3>
            <div className="flex flex-wrap gap-2">
              {s.items.map((item) => (
                <span
                  key={item}
                  className="text-xs px-3 py-1 rounded-full bg-white/5 text-muted border border-white/10"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
