import { motion } from 'framer-motion'
import { GraduationCap, Calendar, Building2 } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'

const education = [
  {
    degree: 'Bachelor of Arts (B.A)',
    year: '2019',
    institution: 'AIOU Islamabad',
    desc: 'Allama Iqbal Open University — Broadening academic foundation through distance learning.',
    level: 'Bachelors',
    color: 'from-sky-500 to-sky-700',
  },
  {
    degree: 'DAE Electrical',
    year: '2014',
    institution: 'PBTE Lahore',
    desc: 'Punjab Board of Technical Education — Specialized technical training in electrical engineering.',
    level: 'Diploma',
    color: 'from-blue-500 to-blue-700',
  },
  {
    degree: 'Matriculation (SSC)',
    year: '2011',
    institution: 'BISE Lahore',
    desc: 'Board of Intermediate & Secondary Education Lahore — Foundational secondary education.',
    level: 'Matric',
    color: 'from-cyan-500 to-cyan-700',
  },
]

export default function Education({ isDark }) {
  return (
    <section id="education" className={`section-py ${isDark ? 'bg-slate-900/40' : 'bg-sky-50/50'}`}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Education"
          title="Academic Background"
          subtitle="A solid academic foundation complementing hands-on technical expertise"
          isDark={isDark}
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {education.map((edu, i) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="glass rounded-2xl overflow-hidden group cursor-default transition-all duration-300 hover:border-sky-500/30"
            >
              {/* Top gradient bar */}
              <div className={`h-1.5 bg-gradient-to-r ${edu.color}`} />

              <div className="p-6">
                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${edu.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <GraduationCap size={22} className="text-white" />
                </div>

                {/* Level badge */}
                <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-500/10 text-sky-400 border border-sky-500/20 mb-3">
                  {edu.level}
                </span>

                {/* Degree */}
                <h3 className={`font-bold text-base mb-3 leading-snug ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {edu.degree}
                </h3>

                {/* Meta */}
                <div className="space-y-1.5 mb-4">
                  <div className={`flex items-center gap-2 text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    <Building2 size={13} className="text-sky-400 flex-shrink-0" />
                    {edu.institution}
                  </div>
                  <div className={`flex items-center gap-2 text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    <Calendar size={13} className="text-sky-400 flex-shrink-0" />
                    {edu.year}
                  </div>
                </div>

                {/* Description */}
                <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>
                  {edu.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
