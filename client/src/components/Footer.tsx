import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Coffee, InstagramLogo, FacebookLogo, TwitterLogo, YoutubeLogo, PaperPlaneTilt, MapPin, Phone, EnvelopeSimple, Clock, ArrowUp } from '@phosphor-icons/react'
import toast from 'react-hot-toast'

const quickLinks = [
  { href: '#about', label: 'Nosotros' },
  { href: '#menu', label: 'Menú' },
  { href: '#gallery', label: 'Galería' },
  { href: '#testimonials', label: 'Reseñas' },
  { href: '#reservation', label: 'Reservaciones' },
  { href: '#contact', label: 'Contacto' },
]

const socials = [
  { icon: InstagramLogo, href: '#', label: 'Instagram' },
  { icon: FacebookLogo,  href: '#', label: 'Facebook' },
  { icon: TwitterLogo,   href: '#', label: 'Twitter' },
  { icon: YoutubeLogo,   href: '#', label: 'YouTube' },
]

const contactInfo = [
  { icon: MapPin,         text: 'Calle del Café 42\nCiudad de México, CDMX' },
  { icon: Phone,          text: '+52 55 1234 5678' },
  { icon: EnvelopeSimple, text: 'hola@coffeeandcake.mx' },
  { icon: Clock,          text: 'Lun–Vie 7am–9pm\nSáb–Dom 8am–10pm' },
]

const colVariants = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Footer() {
  const [email, setEmail] = useState('')
  const reduced = useReducedMotion()

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    toast.success('¡Suscrito! Te llegará nuestro newsletter. ☕')
    setEmail('')
  }

  return (
    <footer className="bg-brown-950 border-t border-brown-800/40 relative overflow-hidden">
      {/* Ambient background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background: 'radial-gradient(ellipse 80% 50% at 50% 120%, rgba(196,136,90,0.08) 0%, transparent 70%)',
        }}
      />

      {/* Top band */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <motion.div
            custom={0}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={colVariants}
            className="space-y-5"
          >
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="flex items-center gap-2.5 w-fit"
            >
              <div className="w-9 h-9 bg-brown-300 rounded-full flex items-center justify-center">
                <Coffee size={20} weight="duotone" className="text-brown-900" />
              </div>
              <span className="font-serif italic text-xl font-bold text-white">
                Coffee <span className="text-brown-300">&amp;</span> Cake
              </span>
            </motion.div>
            <p className="text-brown-400 text-sm leading-relaxed">
              Café de origen único y pasteles artesanales. Un rincón donde el tiempo se detiene
              y cada visita es una experiencia memorable.
            </p>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }, i) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.08, type: 'spring', stiffness: 300, damping: 18 }}
                  whileHover={{ y: -4, color: '#c4885a', borderColor: 'rgba(196,136,90,0.5)' }}
                  whileTap={{ scale: 0.92 }}
                  className="w-9 h-9 rounded-lg bg-brown-800/50 border border-brown-700/40 flex items-center justify-center text-brown-400 transition-colors"
                >
                  <Icon size={20} weight="duotone" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            custom={1}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={colVariants}
          >
            <h4 className="font-serif text-white font-semibold mb-5 text-lg">Navegación</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                >
                  <a
                    href={l.href}
                    className="group flex items-center gap-1.5 text-brown-400 hover:text-brown-300 text-sm transition-colors duration-200"
                  >
                    <span className="inline-block w-0 group-hover:w-3 overflow-hidden transition-all duration-300 text-brown-300">→</span>
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact info */}
          <motion.div
            custom={2}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={colVariants}
          >
            <h4 className="font-serif text-white font-semibold mb-5 text-lg">Encuéntranos</h4>
            <ul className="space-y-4">
              {contactInfo.map(({ icon: Icon, text }, i) => (
                <motion.li
                  key={text}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.25 + i * 0.08 }}
                  className="flex gap-3 items-start group"
                >
                  <Icon
                    size={18}
                    weight="duotone"
                    className="text-brown-300 mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform duration-200"
                  />
                  <span className="text-brown-400 text-sm whitespace-pre-line group-hover:text-brown-300 transition-colors duration-200">
                    {text}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div
            custom={3}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={colVariants}
          >
            <h4 className="font-serif text-white font-semibold mb-2 text-lg">Newsletter</h4>
            <p className="text-brown-400 text-sm mb-5">
              Recibe nuestras novedades, menús de temporada y ofertas exclusivas.
            </p>
            <form onSubmit={handleNewsletter} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@correo.com"
                required
                className="input flex-1 text-sm py-2.5"
              />
              <motion.button
                whileHover={{ scale: 1.08, rotate: reduced ? 0 : 12 }}
                whileTap={{ scale: 0.92 }}
                type="submit"
                className="p-2.5 bg-brown-300 hover:bg-brown-400 text-brown-950 rounded-xl transition-colors"
                aria-label="Suscribirse"
              >
                <PaperPlaneTilt size={20} weight="bold" />
              </motion.button>
            </form>
            <p className="text-brown-600 text-xs mt-3">Sin spam. Cancela cuando quieras.</p>
          </motion.div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-brown-800/40 py-5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-brown-600">
          <span>© {new Date().getFullYear()} Coffee &amp; Cake — Todos los derechos reservados.</span>
          <span className="flex items-center gap-1">
            Hecho con <span className="text-brown-400 animate-breathe inline-block">♥</span> y mucho café.
          </span>

          {/* Back to top */}
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            whileHover={{ y: -3, color: '#c4885a' }}
            whileTap={{ scale: 0.9 }}
            className="flex items-center gap-1.5 text-brown-600 hover:text-brown-300 transition-colors"
            aria-label="Volver arriba"
          >
            <ArrowUp size={14} weight="bold" />
            <span>Arriba</span>
          </motion.button>
        </div>
      </div>
    </footer>
  )
}
