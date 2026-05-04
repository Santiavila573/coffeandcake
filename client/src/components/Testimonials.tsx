import { motion, AnimatePresence } from 'framer-motion'
import { Star, Quotes, CaretLeft, CaretRight, X } from '@phosphor-icons/react'
import { useState, useEffect, useCallback } from 'react'

const testimonials = [
  { name: 'María González', role: 'Diseñadora gráfica', avatar: 'https://i.pravatar.cc/80?img=47', rating: 5, text: 'El mejor café de la ciudad, sin duda. El cheesecake de frutos rojos es una obra de arte. Ya es mi tercera visita esta semana.' },
  { name: 'Carlos Herrera', role: 'Developer remoto', avatar: 'https://i.pravatar.cc/80?img=12', rating: 5, text: 'Ambiente increíble, música suave y el cold brew es el mejor que he probado. Perfecto para trabajar. Wi-Fi excelente y enchufes en cada mesa.' },
  { name: 'Laura Martínez', role: 'Mamá de 3', avatar: 'https://i.pravatar.cc/80?img=44', rating: 5, text: 'Trajimos a toda la familia el domingo para el brunch. Los pancakes de arándanos hicieron llorar de felicidad a mi hija. ¡Volveremos pronto!' },
  { name: 'Diego Ramos', role: 'Barista aficionado', avatar: 'https://i.pravatar.cc/80?img=15', rating: 5, text: 'Los baristas saben exactamente lo que hacen. La extracción del espresso es impecable. Rara vez encuentras este nivel de calidad.' },
  { name: 'Sofía Reyes', role: 'Escritora', avatar: 'https://i.pravatar.cc/80?img=49', rating: 5, text: 'Vengo cada mañana a escribir. El ambiente es inspirador, el café es consistente y el personal siempre me recuerda el pedido. ¡Mi lugar favorito!' },
  { name: 'Andrés Castillo', role: 'Chef ejecutivo', avatar: 'https://i.pravatar.cc/80?img=8', rating: 5, text: 'Como cocinero, reconozco calidad. Los pasteles son técnicamente perfectos y los ingredientes son de primera. Respeto total por su trabajo.' },
]

function TestiCard({ name, role, avatar, rating, text, onClick }: (typeof testimonials)[0] & { onClick: () => void }) {
  return (
    <div 
      onClick={onClick}
      className="flex-shrink-0 w-[280px] sm:w-[320px] glass rounded-2xl p-5 sm:p-6 space-y-3 sm:space-y-4 border border-white/5 shadow-xl hover:bg-white/[0.07] transition-all duration-300 cursor-pointer group/card"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img src={avatar} alt={name} className="w-9 h-9 sm:w-11 sm:h-11 rounded-full object-cover ring-2 ring-brown-400/20" />
            <div className="absolute -bottom-1 -right-1 bg-brown-300 rounded-full p-0.5 shadow-sm">
               <Quotes size={10} weight="fill" className="text-brown-950" />
            </div>
          </div>
          <div>
            <p className="text-brown-50 font-bold text-xs sm:text-sm leading-tight group-hover/card:text-brown-300 transition-colors">{name}</p>
            <p className="text-brown-500 text-[10px] sm:text-xs">{role}</p>
          </div>
        </div>
        <div className="flex items-center gap-0.5 bg-brown-300/10 px-2 py-1 rounded-lg">
          <Star size={12} weight="fill" className="text-amber-400" />
          <span className="text-[10px] font-bold text-amber-400">{rating.toFixed(1)}</span>
        </div>
      </div>
      
      <p className="text-brown-200/90 text-xs sm:text-sm leading-relaxed italic line-clamp-3 relative pl-3 border-l-2 border-brown-700/50 group-hover/card:border-brown-300 transition-colors">
        "{text}"
      </p>
      <div className="pt-2 text-[10px] text-brown-500 font-medium uppercase tracking-wider opacity-0 group-hover/card:opacity-100 transition-opacity">
        Hacer clic para leer más
      </div>
    </div>
  )
}

const fadeUp = { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } }
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } }

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [selected, setSelected] = useState<(typeof testimonials)[0] | null>(null)

  const next = useCallback(() => {
    setIndex((prev) => (prev + 1) % testimonials.length)
  }, [])

  const prev = useCallback(() => {
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }, [])

  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [isPaused, next])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    
    // Active only when the mouse is over the testimonials section
    if (isPaused) {
      window.addEventListener('keydown', handleKeyDown)
    }
    
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isPaused, prev, next])

  return (
    <section id="testimonials" className="section-pad bg-brown-900/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">

        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={stagger}
          className="text-center mb-14"
        >
          <motion.p variants={fadeUp} className="text-brown-300 text-sm font-semibold uppercase tracking-[0.2em] mb-3">
            Reseñas
          </motion.p>
          <motion.h2 variants={fadeUp} className="section-title">
            Lo que dicen<br />
            <span className="text-gradient">nuestros clientes.</span>
          </motion.h2>
          <motion.div variants={fadeUp} className="divider" />
          <motion.p variants={fadeUp} className="section-subtitle">
            Más de 5 000 reseñas de 5 estrellas y contando.
          </motion.p>
        </motion.div>

        {/* Carousel Container */}
        <div 
          className="relative group"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Navigation Arrows */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-2 sm:-left-6 -right-2 sm:-right-6 flex justify-between z-20 pointer-events-none">
            <motion.button
              whileHover={{ scale: 1.1, backgroundColor: 'rgba(196,136,90,1)', color: '#1a0e07' }}
              whileTap={{ scale: 0.9 }}
              onClick={prev}
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-brown-800/80 border border-brown-700/50 text-brown-300 flex items-center justify-center pointer-events-auto backdrop-blur-sm shadow-xl transition-colors duration-300"
              aria-label="Anterior"
            >
              <CaretLeft size={24} weight="bold" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1, backgroundColor: 'rgba(196,136,90,1)', color: '#1a0e07' }}
              whileTap={{ scale: 0.9 }}
              onClick={next}
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-brown-800/80 border border-brown-700/50 text-brown-300 flex items-center justify-center pointer-events-auto backdrop-blur-sm shadow-xl transition-colors duration-300"
              aria-label="Siguiente"
            >
              <CaretRight size={24} weight="bold" />
            </motion.button>
          </div>

          {/* Cards Slider */}
          <div className="overflow-hidden py-4">
            <motion.div
              className="flex gap-4 sm:gap-6"
              animate={{ 
                x: `calc(-${index * 100}% - ${index * 16}px)` 
              }}
              transition={{ type: 'spring', damping: 30, stiffness: 150 }}
              style={{
                width: '100%'
              }}
            >
              {testimonials.map((t, i) => (
                <div key={i} className="w-full shrink-0 flex justify-center">
                  <TestiCard {...t} onClick={() => setSelected(t)} />
                </div>
              ))}
            </motion.div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`transition-all duration-300 rounded-full ${
                  index === i ? 'w-8 h-2 bg-brown-300' : 'w-2 h-2 bg-brown-800 hover:bg-brown-700'
                }`}
                aria-label={`Ir a reseña ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Testimonial Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[100] bg-brown-950/90 backdrop-blur-md flex items-end sm:items-center justify-center sm:p-6"
          >
            <motion.div
              initial={{ scale: 1, opacity: 0, y: '100%' }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 1, opacity: 0, y: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full sm:max-w-lg bg-brown-900 border-t sm:border border-brown-700/50 rounded-t-3xl sm:rounded-[2rem] shadow-2xl max-h-[90dvh] sm:max-h-none flex flex-col"
            >
              {/* Drag handle — mobile only */}
              <div className="sm:hidden flex justify-center pt-3 pb-1 shrink-0">
                <div className="w-10 h-1 rounded-full bg-brown-700" />
              </div>

              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-brown-950/50 text-brown-300 flex items-center justify-center hover:bg-brown-800 transition-colors"
                aria-label="Cerrar"
              >
                <X size={20} weight="bold" />
              </button>

              {/* Scrollable content */}
              <div className="overflow-y-auto hide-scrollbar p-6 sm:p-10">
                <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
                  <img
                    src={selected.avatar}
                    alt={selected.name}
                    className="w-12 h-12 sm:w-16 sm:h-16 rounded-full object-cover ring-4 ring-brown-300/20 shrink-0"
                  />
                  <div>
                    <h3 className="font-serif text-lg sm:text-2xl font-bold text-brown-50 leading-tight">{selected.name}</h3>
                    <p className="text-brown-400 text-sm">{selected.role}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1 mb-4 sm:mb-6">
                  {[...Array(selected.rating)].map((_, i) => (
                    <Star key={i} size={18} weight="fill" className="text-amber-400" />
                  ))}
                </div>

                <div className="relative">
                  <Quotes size={40} weight="fill" className="text-brown-300/10 absolute -top-6 -left-4" />
                  <p className="text-brown-100 text-sm sm:text-lg leading-relaxed italic relative">
                    &ldquo;{selected.text}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-brown-800/50 flex justify-between items-center pb-[env(safe-area-inset-bottom)]">
                  <span className="text-brown-500 text-xs font-mono tracking-widest uppercase">Verified Review</span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-brown-300 text-xs font-medium">Cliente Frecuente</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
