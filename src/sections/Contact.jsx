import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, MapPin, Mail, Send, MessageCircle } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'

const contactInfo = [
  {
    Icon: Phone,
    label: 'Phone',
    value: '+92 301 4831412',
    href: 'tel:+923014831412',
    color: 'from-sky-500 to-sky-700',
  },
  {
    Icon: MapPin,
    label: 'Location',
    value: 'Lahore, Pakistan',
    href: 'https://maps.google.com/?q=Lahore,Pakistan',
    color: 'from-blue-500 to-blue-700',
  },
  {
    Icon: Mail,
    label: 'Email',
    value: 'zohaibshaukat76@gmail.com',
    href: 'mailto:zohaibshaukat76@gmail.com',
    color: 'from-cyan-500 to-cyan-700',
  },
]

export default function Contact({ isDark }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    await new Promise(r => setTimeout(r, 1200))
    setSending(false)
    setSent(true)
    setForm({ name: '', email: '', phone: '', message: '' })
    setTimeout(() => setSent(false), 4000)
  }

  const waHref = `https://wa.me/923014831412?text=${encodeURIComponent('Hello Zohaib! I am interested in your services.')}`

  return (
    <section id="contact" className={`section-py ${isDark ? 'bg-slate-900/40' : 'bg-sky-50/50'}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Contact"
          title="Get In Touch"
          subtitle="Ready to service your vehicle? Reach out and let's get started"
          isDark={isDark}
        />

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Left: Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-5"
          >
            <div>
              <h3 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Let&apos;s Work Together
              </h3>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Available for vehicle AC repairs, electrical diagnostics, and preventive maintenance. Contact me for quick, reliable, and professional service.
              </p>
            </div>

            {contactInfo.map(({ Icon, label, value, href, color }, i) => (
              <motion.a
                key={label}
                href={href}
                target={label === 'Location' ? '_blank' : undefined}
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 + 0.2 }}
                whileHover={{ x: 4 }}
                className="flex items-center gap-4 glass rounded-xl p-4 group hover:border-sky-500/30 transition-all duration-200"
              >
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={18} className="text-white" />
                </div>
                <div>
                  <div className={`text-xs font-medium mb-0.5 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>{label}</div>
                  <div className={`text-sm font-semibold ${isDark ? 'text-white group-hover:text-sky-400' : 'text-slate-800 group-hover:text-sky-600'} transition-colors`}>
                    {value}
                  </div>
                </div>
              </motion.a>
            ))}

            {/* WhatsApp CTA */}
            <motion.a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-3 w-full py-3.5 rounded-xl font-semibold text-sm text-white shadow-lg transition-shadow hover:shadow-green-500/30"
              style={{ background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)' }}
            >
              <MessageCircle size={18} />
              Chat on WhatsApp
            </motion.a>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="glass rounded-2xl p-7 relative overflow-hidden">
              {/* Top accent */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-400 to-sky-600 rounded-t-2xl" />

              <h3 className={`font-bold text-lg mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Send a Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className={`block text-xs font-medium mb-1.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Enter your name"
                      className={`w-full px-4 py-2.5 rounded-lg text-sm outline-none border transition-colors focus:border-sky-500 ${
                        isDark
                          ? 'bg-slate-800/70 border-slate-700 text-white placeholder-slate-500 focus:bg-slate-800'
                          : 'bg-white border-slate-200 text-slate-800 placeholder-slate-400 focus:bg-white'
                      }`}
                    />
                  </div>
                  <div>
                    <label className={`block text-xs font-medium mb-1.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+92 xxx xxxxxxx"
                      className={`w-full px-4 py-2.5 rounded-lg text-sm outline-none border transition-colors focus:border-sky-500 ${
                        isDark
                          ? 'bg-slate-800/70 border-slate-700 text-white placeholder-slate-500 focus:bg-slate-800'
                          : 'bg-white border-slate-200 text-slate-800 placeholder-slate-400 focus:bg-white'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className={`block text-xs font-medium mb-1.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="Enter your email"
                    className={`w-full px-4 py-2.5 rounded-lg text-sm outline-none border transition-colors focus:border-sky-500 ${
                      isDark
                        ? 'bg-slate-800/70 border-slate-700 text-white placeholder-slate-500 focus:bg-slate-800'
                        : 'bg-white border-slate-200 text-slate-800 placeholder-slate-400 focus:bg-white'
                    }`}
                  />
                </div>

                <div>
                  <label className={`block text-xs font-medium mb-1.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    placeholder="Describe your vehicle issue or service needed..."
                    className={`w-full px-4 py-2.5 rounded-lg text-sm outline-none border transition-colors focus:border-sky-500 resize-none ${
                      isDark
                        ? 'bg-slate-800/70 border-slate-700 text-white placeholder-slate-500 focus:bg-slate-800'
                        : 'bg-white border-slate-200 text-slate-800 placeholder-slate-400 focus:bg-white'
                    }`}
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={sending || sent}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                    sent
                      ? 'bg-green-500 text-white'
                      : 'bg-gradient-to-r from-sky-500 to-sky-600 text-white shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40 disabled:opacity-70'
                  }`}
                >
                  {sent ? (
                    <>Message Sent!</>
                  ) : sending ? (
                    <>
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full inline-block"
                      />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
