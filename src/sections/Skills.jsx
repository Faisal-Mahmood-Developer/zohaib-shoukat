import { motion } from 'framer-motion'
import { Thermometer, Zap, Search, Shield, ClipboardCheck, Users } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'

const skills = [
  {
    Icon: Thermometer,
    title: 'Vehicle AC Repair & Maintenance',
    level: 95,
    desc: 'Complete servicing of automotive air conditioning systems, refrigerant refilling, and component replacement.',
    color: 'from-sky-400 to-sky-600',
  },
  {
    Icon: Zap,
    title: 'Electrical Diagnostics',
    level: 90,
    desc: 'Advanced diagnosis of vehicle electrical faults using modern tools and systematic troubleshooting.',
    color: 'from-blue-400 to-blue-600',
  },
  {
    Icon: Search,
    title: 'Automotive Troubleshooting',
    level: 92,
    desc: 'Identifying root causes of complex automotive issues quickly and accurately to minimize downtime.',
    color: 'from-cyan-400 to-cyan-600',
  },
  {
    Icon: Shield,
    title: 'Preventive Maintenance',
    level: 88,
    desc: 'Scheduled maintenance routines to prevent failures and extend the lifespan of vehicle systems.',
    color: 'from-teal-400 to-teal-600',
  },
  {
    Icon: ClipboardCheck,
    title: 'Technical Inspection',
    level: 90,
    desc: 'Thorough inspection of electrical and AC components to ensure safety and compliance standards.',
    color: 'from-sky-300 to-sky-500',
  },
  {
    Icon: Users,
    title: 'Teamwork & Problem Solving',
    level: 85,
    desc: 'Collaborative work environment experience with strong communication and critical thinking skills.',
    color: 'from-blue-300 to-blue-500',
  },
]

function SkillCard({ skill, index, isDark }) {
  const { Icon, title, level, desc, color } = skill

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="glass rounded-2xl p-6 group cursor-default transition-all duration-300 hover:border-sky-500/30"
    >
      {/* Icon */}
      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
        <Icon size={22} className="text-white" />
      </div>

      {/* Title */}
      <h3 className={`font-bold text-base mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>{title}</h3>
      <p className={`text-sm leading-relaxed mb-5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{desc}</p>

      {/* Progress bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between items-center">
          <span className={`text-xs font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Proficiency</span>
          <span className="text-xs font-bold text-sky-400">{level}%</span>
        </div>
        <div className={`h-1.5 rounded-full overflow-hidden ${isDark ? 'bg-slate-700' : 'bg-slate-200'}`}>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${level}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: index * 0.08 + 0.3, ease: 'easeOut' }}
            className={`h-full rounded-full bg-gradient-to-r ${color}`}
          />
        </div>
      </div>
    </motion.div>
  )
}

export default function Skills({ isDark }) {
  return (
    <section id="skills" className={`section-py ${isDark ? 'bg-slate-900/40' : 'bg-sky-50/50'}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="My Skills"
          title="Core Competencies"
          subtitle="Specialized skills developed through years of hands-on automotive experience"
          isDark={isDark}
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((skill, i) => (
            <SkillCard key={skill.title} skill={skill} index={i} isDark={isDark} />
          ))}
        </div>
      </div>
    </section>
  )
}
