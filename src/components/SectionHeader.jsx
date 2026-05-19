import { motion } from 'framer-motion'

export default function SectionHeader({ tag, title, subtitle, isDark }) {
  return (
    <div className="text-center mb-14">
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase bg-sky-500/10 text-sky-400 border border-sky-500/20 mb-4"
      >
        {tag}
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className={`text-3xl sm:text-4xl font-bold mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className={`max-w-xl mx-auto text-sm sm:text-base ${isDark ? 'text-slate-400' : 'text-slate-500'}`}
        >
          {subtitle}
        </motion.p>
      )}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-4 mx-auto w-16 h-1 rounded-full bg-gradient-to-r from-sky-400 to-sky-600"
      />
    </div>
  )
}
