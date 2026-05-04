import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { WhatsappLogo, ChatTeardropText } from '@phosphor-icons/react'

export default function WhatsAppButton() {
  const [isVisible, setIsVisible] = useState(false)
  const [showTooltip, setShowTooltip] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 100)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.5 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.5 }}
          transition={{ type: 'spring', stiffness: 300, damping: 22 }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3"
        >
          {/* Tooltip */}
          <AnimatePresence>
            {showTooltip && (
              <motion.div
                initial={{ opacity: 0, x: 12, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 12, scale: 0.9 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="bg-brown-900 border border-brown-700/50 text-brown-100 text-sm font-medium px-4 py-2.5 rounded-2xl shadow-xl whitespace-nowrap flex items-center gap-2"
              >
                <ChatTeardropText size={16} weight="duotone" className="text-[#25D366]" />
                ¿Hablamos por WhatsApp?
                {/* Arrow */}
                <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-3 h-3 bg-brown-900 border-r border-t border-brown-700/50 rotate-45" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Button */}
          <motion.a
            href="https://wa.me/1234567890"
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
            onFocus={() => setShowTooltip(true)}
            onBlur={() => setShowTooltip(false)}
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.9 }}
            className="relative flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-[0_4px_14px_rgba(37,211,102,0.45)] hover:shadow-[0_6px_20px_rgba(37,211,102,0.65)] transition-shadow duration-300"
            aria-label="Contactar por WhatsApp"
          >
            {/* Pulse ring */}
            <span
              aria-hidden
              className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25"
              style={{ animationDuration: '2.5s' }}
            />
            {/* Glow ring on hover */}
            <motion.span
              aria-hidden
              className="absolute inset-0 rounded-full"
              whileHover={{ boxShadow: '0 0 0 8px rgba(37,211,102,0.15)' }}
              transition={{ duration: 0.3 }}
            />
            <motion.div
              animate={{ y: [0, -3, 0] }}
              transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
            >
              <WhatsappLogo size={30} weight="fill" />
            </motion.div>
          </motion.a>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
