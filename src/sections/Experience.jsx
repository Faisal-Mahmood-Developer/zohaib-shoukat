import { motion } from 'framer-motion'
import { Briefcase, Calendar, MapPin, CircleCheck as CheckCircle2 } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'

const responsibilities = [
  'Vehicle AC repair and maintenance including compressor, condenser, and evaporator services',
  'Automotive electrical troubleshooting and fault diagnosis using diagnostic tools',
  'Preventive maintenance scheduling and execution for fleet and individual vehicles',
  'Technical support and customer satisfaction through quality work and timely delivery',
]

export default function Experience({ isDark }) {
  return (
    <section id="experience" className="section-py relative">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute right-0 top-1/2 w-64 h-64 rounded-full bg-sky-600/5 blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Experience"
          title="Work History"
          subtitle="Building expertise through real-world automotive service"
          isDark={isDark}
        />

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-sky-500/60 via-sky-500/20 to-transparent hidden sm:block" />

          {/* Entry */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative sm:pl-16"
          >
            {/* Timeline dot */}
            <div className="absolute left-0 top-6 hidden sm:flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-sky-400 to-sky-700 glow shadow-xl z-10">
              <Briefcase size={20} className="text-white" />
            </div>

            {/* Card */}
            <div className="glass rounded-2xl p-6 sm:p-8 relative overflow-hidden">
              {/* Top accent */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-400 to-sky-600 rounded-t-2xl" />

              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-6">
                <div>
                  <h3 className={`text-xl font-bold mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    Auto Car AC Electrician
                  </h3>
                  <p className="text-sky-400 font-semibold text-base">Bulhay Shah Auto Workshop</p>
                </div>
                <div className="flex flex-col sm:items-end gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-sky-500/10 text-sky-400 text-xs font-semibold border border-sky-500/20">
                    <Calendar size={12} />
                    2019 – 2025
                  </span>
                  <span className={`inline-flex items-center gap-1.5 text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    <MapPin size={12} className="text-sky-400" />
                    Lahore, Pakistan
                  </span>
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-gradient-to-r from-sky-500/20 to-transparent mb-6" />

              {/* Responsibilities */}
              <div>
                <h4 className={`text-sm font-semibold uppercase tracking-wider mb-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Key Responsibilities
                </h4>
                <ul className="space-y-3">
                  {responsibilities.map((item, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 + 0.2 }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle2 size={17} className="text-sky-400 flex-shrink-0 mt-0.5" />
                      <span className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                        {item}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Duration badge */}
              <div className={`mt-6 pt-5 border-t ${isDark ? 'border-slate-700/50' : 'border-slate-200'}`}>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    6 Years of dedicated service — Building expertise in automotive AC &amp; electrical systems
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
