import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CaretLeft, CaretRight, MagnifyingGlassPlus } from '@phosphor-icons/react'

const images = [
  { src: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1200&q=85', alt: 'Arte latte',           tag: 'Café' },
  { src: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900&q=85',  alt: 'Cheesecake',          tag: 'Pasteles' },
  { src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=900&q=85',     alt: 'Interior',            tag: 'Ambiente' },
  { src: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=900&q=85',  alt: 'Tarta de chocolate',  tag: 'Pasteles' },
  { src: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1200&q=85', alt: 'Barra de café',       tag: 'Ambiente' },
  { src: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=900&q=85',  alt: 'Espresso',            tag: 'Café' },
  { src: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=900&q=85',  alt: 'Pancakes',            tag: 'Brunch' },
  { src: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=900&q=85',  alt: 'Cappuccino',          tag: 'Café' },
  { src: 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=900&q=85',  alt: 'Avocado toast',       tag: 'Brunch' },
]

const TAGS = ['Todos', 'Café', 'Pasteles', 'Ambiente', 'Brunch']

const fadeUp = { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22,1,0.36,1] } } }
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } }

export default function Gallery() {
  const [tag, setTag] = useState('Todos')
  const [lightbox, setLightbox] = useState<{ open: boolean; idx: number }>({ open: false, idx: 0 })

  const filtered = tag === 'Todos' ? images : images.filter((i) => i.tag === tag)

  const open  = useCallback((idx: number) => { setLightbox({ open: true, idx }) }, [])
  const close  = useCallback(() => { setLightbox((s) => ({ ...s, open: false })) }, [])
  const prev   = useCallback(() => { setLightbox((s) => ({ open: true, idx: (s.idx - 1 + filtered.length) % filtered.length })) }, [filtered.length])
  const next   = useCallback(() => { setLightbox((s) => ({ open: true, idx: (s.idx + 1) % filtered.length })) }, [filtered.length])

  useEffect(() => {
    if (!lightbox.open) return
    const fn = (e: KeyboardEvent) => {
      if (e.key === 'Escape')     close()
      if (e.key === 'ArrowLeft')  prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', fn)
    return () => window.removeEventListener('keydown', fn)
  }, [lightbox.open, prev, next, close])

  return (
    <section id="gallery" className="section-pad bg-brown-950">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={stagger}
          className="text-center mb-12"
        >
          <motion.p variants={fadeUp} className="text-brown-300 text-sm font-semibold uppercase tracking-[0.2em] mb-3">
            Galería
          </motion.p>
          <motion.h2 variants={fadeUp} className="section-title">
            Momentos que<br />
            <span className="text-gradient">saben a hogar.</span>
          </motion.h2>
          <motion.div variants={fadeUp} className="divider" />
        </motion.div>

        {/* Filter */}
        <motion.div
          initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex gap-2 justify-center flex-wrap mb-10"
        >
          {TAGS.map((t, i) => (
            <motion.button
              key={t}
              onClick={() => setTag(t)}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, type: 'spring', stiffness: 300, damping: 20 }}
              whileHover={{ y: -3, scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                tag === t
                  ? 'bg-brown-300 text-brown-950 shadow-lg shadow-brown-300/20'
                  : 'bg-brown-800/50 text-brown-300 hover:bg-brown-700/50'
              }`}
            >
              {t}
            </motion.button>
          ))}
        </motion.div>

        {/* Masonry — blur-reveal stagger */}
        <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          <AnimatePresence>
            {filtered.map((img, i) => (
              <motion.div
                key={img.src}
                layout
                initial={{ opacity: 0, y: 28, scale: 0.94, filter: 'blur(12px)' }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 0.9, filter: 'blur(8px)' }}
                transition={{
                  delay: (i % 6) * 0.07,
                  duration: 0.65,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="break-inside-avoid relative group overflow-hidden rounded-2xl cursor-pointer"
                onClick={() => open(i)}
                whileHover={{ scale: 1.02 }}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  loading="lazy"
                />
                {/* Hover overlay — slides up */}
                <motion.div
                  initial={{ y: '100%', opacity: 0 }}
                  whileHover={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 bg-gradient-to-t from-brown-950/90 via-brown-950/50 to-transparent flex items-end p-4 flex-col justify-end gap-1"
                >
                  <div className="flex items-center gap-2 w-full justify-between">
                    <span className="text-white text-sm font-medium">{img.alt}</span>
                    <motion.div
                      initial={{ scale: 0.5, rotate: -20 }}
                      whileHover={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 400 }}
                    >
                      <MagnifyingGlassPlus size={24} weight="duotone" className="text-brown-300" />
                    </motion.div>
                  </div>
                  <span className="badge bg-brown-300/20 text-brown-200 border border-brown-300/30 self-start">{img.tag}</span>
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox.open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex flex-col items-center justify-center"
            onClick={close}
          >
            {/* Close */}
            <button
              onClick={close}
              className="absolute top-4 right-4 sm:top-5 sm:right-5 w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 active:scale-95 transition-all z-10 touch-manipulation"
              aria-label="Cerrar"
            >
              <X size={20} weight="bold" />
            </button>

            {/* Image area */}
            <div className="flex-1 flex items-center justify-center w-full px-16 sm:px-20 py-14 sm:py-8">
              <AnimatePresence mode="wait">
                <motion.img
                  key={lightbox.idx}
                  initial={{ opacity: 0, scale: 0.88 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.88 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  src={filtered[lightbox.idx]?.src}
                  alt={filtered[lightbox.idx]?.alt}
                  className="max-h-[70dvh] sm:max-h-[85vh] max-w-full object-contain rounded-xl shadow-2xl"
                  onClick={(e) => e.stopPropagation()}
                />
              </AnimatePresence>
            </div>

            {/* Prev */}
            <motion.button
              onClick={(e) => { e.stopPropagation(); prev() }}
              whileHover={{ x: -2 }}
              whileTap={{ scale: 0.9 }}
              className="absolute left-2 sm:left-4 lg:left-8 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-brown-300/40 active:scale-95 transition-all z-10 touch-manipulation"
              aria-label="Anterior"
            >
              <CaretLeft size={22} weight="bold" />
            </motion.button>

            {/* Next */}
            <motion.button
              onClick={(e) => { e.stopPropagation(); next() }}
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.9 }}
              className="absolute right-2 sm:right-4 lg:right-8 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-brown-300/40 active:scale-95 transition-all z-10 touch-manipulation"
              aria-label="Siguiente"
            >
              <CaretRight size={22} weight="bold" />
            </motion.button>

            {/* Counter + alt text */}
            <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1">
              <span className="text-white/50 text-xs font-medium">{filtered[lightbox.idx]?.alt}</span>
              <span className="text-white/40 text-xs">{lightbox.idx + 1} / {filtered.length}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
