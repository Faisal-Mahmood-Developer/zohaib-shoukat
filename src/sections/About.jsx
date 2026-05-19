import { motion } from 'framer-motion'
import { User, Wrench, Star, Clock } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'

// 👇 Import your image here
// 👇 Image from public folder
const profileImage = '/ZOHAIB.png'

const highlights = [
  { Icon: Clock, label: '5+ Years', sub: 'Experience' },
  { Icon: Wrench, label: 'Expert', sub: 'AC & Electrical' },
  { Icon: Star, label: 'Quality', sub: 'Service' },
  { Icon: User, label: 'Dedicated', sub: 'Professional' },
]

export default function About({ isDark }) {
  return (
    <section
      id="about"
      className={`section-py relative ${isDark ? '' : 'bg-dark-section'}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="About Me"
          title="Who I Am"
          subtitle="A passionate automotive professional committed to excellence"
          isDark={isDark}
        />

        {/* 👇 Image Added Below Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex justify-center mb-12"
        >
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-sky-500 to-sky-700 rounded-3xl blur opacity-40 group-hover:opacity-70 transition duration-500"></div>

            <img
              src={profileImage}
              alt="Zohaib Shaukat"
              className="relative w-72 h-72 object-cover rounded-3xl border border-sky-500/20 shadow-2xl"
            />
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Left: Visual card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Main card */}
            <div className="glass rounded-2xl p-8 relative overflow-hidden">
              {/* Decorative corner */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-sky-500/15 to-transparent rounded-bl-2xl" />

              {/* Avatar area */}
              <div className="flex flex-col items-center mb-6">
                <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-sky-500 shadow-lg glow mb-4">
                  <img
                    src={profileImage}
                    alt="Zohaib Shaukat"
                    className="w-full h-full object-cover"
                  />
                </div>

                <h3
                  className={`text-xl font-bold ${
                    isDark ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  Zohaib Shaukat
                </h3>

                <p className="text-sky-400 text-sm font-medium mt-1">
                  Auto Car AC Electrician
                </p>
              </div>

              {/* Divider */}
              <div className="h-px bg-gradient-to-r from-transparent via-sky-500/30 to-transparent mb-6" />

              {/* Highlights grid */}
              <div className="grid grid-cols-2 gap-3">
                {highlights.map(({ Icon, label, sub }, i) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 + 0.3 }}
                    className={`flex items-center gap-3 p-3 rounded-xl ${
                      isDark ? 'bg-slate-800/60' : 'bg-sky-50'
                    }`}
                  >
                    <div className="w-9 h-9 rounded-lg bg-sky-500/15 flex items-center justify-center flex-shrink-0">
                      <Icon size={16} className="text-sky-400" />
                    </div>

                    <div>
                      <div
                        className={`text-sm font-semibold ${
                          isDark ? 'text-white' : 'text-slate-800'
                        }`}
                      >
                        {label}
                      </div>

                      <div
                        className={`text-xs ${
                          isDark ? 'text-slate-500' : 'text-slate-500'
                        }`}
                      >
                        {sub}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Floating accent */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute -bottom-4 -right-4 w-20 h-20 rounded-2xl bg-gradient-to-br from-sky-500 to-sky-700 flex items-center justify-center shadow-xl glow"
            >
              <Wrench size={28} className="text-white" />
            </motion.div>
          </motion.div>

          {/* Right: Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <div>
              <p
                className={`text-lg leading-relaxed ${
                  isDark ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                Dedicated and hardworking Auto Car AC Electrician with{' '}
                <span className="text-sky-400 font-semibold">
                  5+ years
                </span>{' '}
                of practical experience in vehicle electrical systems, air
                conditioning maintenance, and troubleshooting.
              </p>
            </div>

            <div>
              <p
                className={`text-lg leading-relaxed ${
                  isDark ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                Skilled in diagnosing technical issues, repairing automotive
                electrical components, and delivering{' '}
                <span className="text-sky-400 font-semibold">
                  quality services
                </span>{' '}
                within deadlines.
              </p>
            </div>

            {/* Key traits */}
            <div className="space-y-3 pt-2">
              {[
                'Expert in Vehicle AC Systems',
                'Automotive Electrical Diagnostics',
                'Customer-Focused Service',
                'Team Player & Problem Solver',
              ].map((trait, i) => (
                <motion.div
                  key={trait}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.2 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-sky-400 flex-shrink-0" />

                  <span
                    className={`text-sm ${
                      isDark ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {trait}
                  </span>
                </motion.div>
              ))}
            </div>

            <motion.a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                document
                  .getElementById('contact')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }}
              whileHover={{ scale: 1.03, x: 4 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-sky-600 text-white font-semibold text-sm shadow-lg shadow-sky-500/25 mt-2"
            >
              Get In Touch
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}