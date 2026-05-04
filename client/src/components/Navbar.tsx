import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ShoppingBag, List, X, Coffee } from '@phosphor-icons/react'
import { useCartStore, selectItemCount } from '../store/cartStore'

const links = [
  { href: '#about',        label: 'Nosotros' },
  { href: '#menu',         label: 'Menú' },
  { href: '#gallery',      label: 'Galería' },
  { href: '#testimonials', label: 'Reseñas' },
  { href: '#reservation',  label: 'Reservar' },
  { href: '#contact',      label: 'Contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled]           = useState(false)
  const [open, setOpen]                   = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [wiggle, setWiggle]               = useState(false)
  const toggleCart = useCartStore((s) => s.toggleCart)
  const itemCount  = useCartStore(selectItemCount)
  const prevCount  = useRef(itemCount)
  const reducedMotion = useReducedMotion()

  // Trigger wiggle when item count increases
  useEffect(() => {
    if (itemCount > prevCount.current) {
      setWiggle(true)
      const t = setTimeout(() => setWiggle(false), 550)
      prevCount.current = itemCount
      return () => clearTimeout(t)
    }
    prevCount.current = itemCount
  }, [itemCount])

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll, { passive: true })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`)
          }
        })
      },
      { rootMargin: '-20% 0px -70% 0px' }
    )

    links.forEach((l) => {
      const el = document.getElementById(l.href.replace('#', ''))
      if (el) observer.observe(el)
    })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      observer.disconnect()
    }
  }, [])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setOpen(false)
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const target = document.querySelector(href)
    if (target) {
      const offset = 80
      const targetPos = target.getBoundingClientRect().top + window.scrollY - offset
      window.scrollTo({ top: targetPos, behavior: 'smooth' })
    }
  }

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-brown-950/90 backdrop-blur-xl shadow-xl shadow-brown-950/40 border-b border-brown-800/40'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 lg:h-20">
        {/* Logo */}
        <a href="#" onClick={(e) => handleNavClick(e, '#')} className="flex items-center gap-2.5 group z-10">
          <motion.div
            whileHover={{ rotate: 15, scale: 1.1 }}
            transition={{ type: 'spring', stiffness: 400, damping: 12 }}
            className="w-8 h-8 bg-brown-300 rounded-full flex items-center justify-center"
          >
            <Coffee size={18} weight="duotone" className="text-brown-900" />
          </motion.div>
          <span className="font-serif italic text-xl font-bold text-white">
            Coffee <span className="text-brown-300">&amp;</span> Cake
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-7">
          {links.map((l, i) => (
            <motion.li
              key={l.href}
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * i + 0.3, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <a
                href={l.href}
                onClick={(e) => handleNavClick(e, l.href)}
                className={`relative text-[0.875rem] font-medium tracking-wide transition-colors duration-200 group ${
                  activeSection === l.href ? 'text-white' : 'text-white/75 hover:text-white'
                }`}
              >
                {l.label}
                <span className={`absolute -bottom-0.5 left-0 h-px bg-brown-300 transition-all duration-300 ease-out ${
                  activeSection === l.href ? 'w-full' : 'w-0 group-hover:w-full'
                }`} />
              </a>
            </motion.li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleCart}
            className="relative p-2.5 text-white/75 hover:text-brown-300 transition-colors"
            aria-label="Carrito"
          >
            <span className={wiggle && !reducedMotion ? 'animate-wiggle inline-block' : 'inline-block'}>
              <ShoppingBag size={22} weight="duotone" />
            </span>
            <AnimatePresence>
              {itemCount > 0 && (
                <motion.span
                  key="badge"
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0, rotate: 20 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 18 }}
                  className="absolute -top-0.5 -right-0.5 w-[18px] h-[18px] bg-brown-300 text-brown-950 text-[10px] font-bold rounded-full flex items-center justify-center"
                >
                  {itemCount > 9 ? '9+' : itemCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden p-2.5 text-white/75 hover:text-white transition-colors"
            aria-label="Menú"
          >
            <AnimatePresence mode="wait" initial={false}>
              {open ? (
                <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <X size={24} weight="bold" />
                </motion.span>
              ) : (
                <motion.span key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <List size={24} weight="bold" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-brown-950/98 backdrop-blur-xl border-t border-brown-800/30"
          >
            <ul className="px-4 py-4 space-y-1">
              {links.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                >
                  <a
                    href={l.href}
                    onClick={(e) => handleNavClick(e, l.href)}
                    className={`block py-3 px-4 rounded-xl transition-all ${
                      activeSection === l.href
                        ? 'text-white bg-brown-800/40'
                        : 'text-white/80 hover:text-white hover:bg-brown-800/20'
                    }`}
                  >
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
