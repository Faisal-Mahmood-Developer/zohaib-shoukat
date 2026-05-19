import { motion } from 'framer-motion'
import { Globe } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'

const languages = [
  {
    name: 'Urdu',
    level: 'Native',
    proficiency: 100,
    flag: '🇵🇰',
    desc: 'National language — fluent in reading, writing, and speaking.',
  },
  {
    name: 'Punjabi',
    level: 'Native',
    proficiency: 100,
    flag: '🌾',
    desc: 'Mother tongue — natural fluency in everyday communication.',
  },
]

export default function Languages({ isDark }) {
  return (
    <section id="languages" className="section-py relative">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Languages"
          title="Communication"
          subtitle="Languages spoken with native fluency"
          isDark={isDark}
        />

        <div className="grid sm:grid-cols-2 gap-5">
          {languages.map((lang, i) => (
            <motion.div
              key={lang.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ y: -5 }}
              className="glass rounded-2xl p-6 text-center group cursor-default hover:border-sky-500/30 transition-all duration-300"
            >
              {/* Emoji flag */}
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {lang.flag}
              </div>

              <h3 className={`text-xl font-bold mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>{lang.name}</h3>

              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-sky-500/10 text-sky-400 border border-sky-500/20 mb-4">
                {lang.level}
              </span>

              <p className={`text-sm leading-relaxed mb-5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                {lang.desc}
              </p>

              {/* Proficiency bar */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <span className={`text-xs ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Fluency</span>
                  <span className="text-xs font-bold text-sky-400">{lang.proficiency}%</span>
                </div>
                <div className={`h-2 rounded-full overflow-hidden ${isDark ? 'bg-slate-700' : 'bg-slate-200'}`}>
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${lang.proficiency}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: i * 0.15 + 0.3 }}
                    className="h-full rounded-full bg-gradient-to-r from-sky-400 to-sky-600"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Globe accent */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-center"
        >
          <div className={`inline-flex items-center gap-2 text-sm ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
            <Globe size={14} className="text-sky-400" />
            Lahore, Pakistan
          </div>
        </motion.div>
      </div>
    </section>
  )
}
