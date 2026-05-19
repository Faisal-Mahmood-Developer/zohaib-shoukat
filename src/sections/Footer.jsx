import { motion } from 'framer-motion'
import { Zap, Phone, MapPin, Heart } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer({ isDark }) {
  const scrollTo = (href) => {
    const el = document.getElementById(href.replace('#', ''))
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className={`relative ${isDark ? 'bg-slate-950' : 'bg-slate-900'} text-slate-400`}>
      {/* Top gradient border */}
      <div className="h-px bg-gradient-to-r from-transparent via-sky-500/50 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-400 to-sky-700 flex items-center justify-center glow-sm">
                <Zap size={18} className="text-white" />
              </div>
              <span className="text-white font-bold text-lg">Zohaib Shaukat</span>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              Professional Auto Car AC Electrician with 5+ years of experience in vehicle electrical systems and AC maintenance.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <MapPin size={13} className="text-sky-400 flex-shrink-0" />
                Lahore, Pakistan
              </div>
              <a href="tel:+923014831412" className="flex items-center gap-2 text-sm hover:text-sky-400 transition-colors">
                <Phone size={13} className="text-sky-400 flex-shrink-0" />
                +92 301 4831412
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              {navLinks.map(link => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollTo(link.href) }}
                    className="text-sm hover:text-sky-400 transition-colors hover:translate-x-1 inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Services</h4>
            <ul className="space-y-2 text-sm">
              {[
                'Vehicle AC Repair',
                'Electrical Diagnostics',
                'Preventive Maintenance',
                'Technical Inspection',
                'AC Refrigerant Refill',
                'Electrical Troubleshooting',
              ].map(s => (
                <li key={s} className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-sky-500 flex-shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
          <span>
            © {new Date().getFullYear()} Zohaib Shaukat. All rights reserved.
          </span>
          <span className="flex items-center gap-1">
            Made with <Heart size={11} className="text-red-500 fill-red-500" /> in Lahore, Pakistan
          </span>
        </div>
      </div>
    </footer>
  )
}
