import { motion } from 'framer-motion'
import { Phone, MapPin, Download, Mail, ChevronDown, Zap, Wrench, Thermometer } from 'lucide-react'

const floatingIcons = [
  { Icon: Zap, top: '15%', left: '8%', delay: 0 },
  { Icon: Wrench, top: '70%', left: '6%', delay: 0.5 },
  { Icon: Thermometer, top: '20%', right: '8%', delay: 0.3 },
  { Icon: Zap, top: '75%', right: '10%', delay: 0.8 },
]

export default function Hero({ isDark }) {
  const scrollDown = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background gradient blobs */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-sky-600/8 blur-[100px]" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full bg-sky-800/10 blur-[80px]" />
        <div className="absolute top-10 right-1/4 w-[300px] h-[300px] rounded-full bg-sky-400/6 blur-[70px]" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(rgba(14,165,233,1) 1px, transparent 1px), linear-gradient(90deg, rgba(14,165,233,1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Floating Icons */}
      {floatingIcons.map(({ Icon, delay, ...pos }, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, -12, 0] }}
          transition={{ delay, duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute hidden lg:flex items-center justify-center w-12 h-12 rounded-xl glass-white"
          style={pos}
        >
          <Icon size={20} className="text-sky-400" />
        </motion.div>
      ))}

      {/* Main content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto pt-24 pb-16">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-sky-500/20 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className={`text-xs font-medium ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            Available for Work
          </span>
        </motion.div>

        {/* Avatar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mx-auto mb-8 relative w-36 h-36 sm:w-44 sm:h-44"
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-sky-400 to-sky-700 p-[2px] glow">
            <div className={`w-full h-full rounded-full flex items-center justify-center text-5xl font-bold ${isDark ? 'bg-slate-900' : 'bg-white'} text-sky-400`}>
              ZS
            </div>
          </div>
          {/* Ring animation */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            className="absolute -inset-2 rounded-full border border-dashed border-sky-400/30"
          />
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-extrabold mb-3 leading-tight"
        >
          <span className={isDark ? 'text-white' : 'text-slate-900'}>Zohaib </span>
          <span className="gradient-text glow-text">Shaukat</span>
        </motion.h1>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex items-center justify-center gap-2 mb-4"
        >
          <div className="h-px w-12 bg-sky-500/50" />
          <p className="text-sky-400 font-semibold text-lg sm:text-xl tracking-wide">
            Auto Car AC Electrician
          </p>
          <div className="h-px w-12 bg-sky-500/50" />
        </motion.div>

        {/* Location & Phone */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className={`flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 mb-10 text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}
        >
          <span className="flex items-center gap-1.5">
            <MapPin size={14} className="text-sky-400" />
            Lahore, Pakistan
          </span>
          <span className="hidden sm:block w-1 h-1 rounded-full bg-slate-600" />
          <a href="tel:+923014831412" className="flex items-center gap-1.5 hover:text-sky-400 transition-colors">
            <Phone size={14} className="text-sky-400" />
            +92 301 4831412
          </a>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-sky-500 to-sky-600 text-white font-semibold text-sm shadow-lg shadow-sky-500/30 hover:shadow-sky-500/50 transition-shadow"
          >
            <Mail size={16} />
            Contact Me
          </motion.a>

          <motion.a
            href="#"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className={`flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-sm border transition-all ${
              isDark
                ? 'border-sky-500/30 text-sky-400 hover:bg-sky-500/10 hover:border-sky-400/50'
                : 'border-sky-400/40 text-sky-600 hover:bg-sky-50 hover:border-sky-500'
            }`}
          >
            <Download size={16} />
            Download CV
          </motion.a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-14 grid grid-cols-3 gap-4 max-w-sm mx-auto"
        >
          {[
            { value: '5+', label: 'Years Exp.' },
            { value: '500+', label: 'Cars Serviced' },
            { value: '100%', label: 'Satisfaction' },
          ].map((stat) => (
            <div key={stat.label} className="glass rounded-xl p-3 text-center">
              <div className="text-2xl font-bold gradient-text">{stat.value}</div>
              <div className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollDown}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ delay: 1.2, duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 ${isDark ? 'text-slate-500 hover:text-sky-400' : 'text-slate-400 hover:text-sky-500'} transition-colors`}
        aria-label="Scroll down"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown size={18} />
      </motion.button>
    </section>
  )
}
