import { useState, useEffect, useRef, useCallback, memo } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion'
import { CaretLeft, CaretRight, ArrowRight } from '@phosphor-icons/react'

const slides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1600&q=80',
    eyebrow: 'Café de Especialidad',
    title: 'Arte en cada taza,\npasión en cada sorbo.',
    caption: 'Granos seleccionados de los mejores productores del mundo.',
    cta: 'Ver Menú', href: '#menu',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1600&q=80',
    eyebrow: 'Pasteles Artesanales',
    title: 'Horneado fresco\ncada mañana.',
    caption: 'Recetas propias con ingredientes frescos de temporada.',
    cta: 'Explorar Pasteles', href: '#menu',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1600&q=80',
    eyebrow: 'Ambiente Único',
    title: 'Tu lugar favorito\npara cada momento.',
    caption: 'Perfecto para trabajar, reunirte o simplemente descansar.',
    cta: 'Reservar Mesa', href: '#reservation',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1600&q=80',
    eyebrow: 'Baristas Certificados',
    title: 'La preparación\nperfecta existe.',
    caption: 'Técnica italiana + creatividad local = experiencia única.',
    cta: 'Conocer Más', href: '#about',
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1600&q=80',
    eyebrow: 'Brunch & Weekend',
    title: 'Los fines de semana\ntienen otro sabor.',
    caption: 'Menú especial con los mejores ingredientes de temporada.',
    cta: 'Ver Brunch', href: '#menu',
  },
]

const DURATION = 5800

// ── CSS-based split text (zero JS animation overhead per word) ──
// Uses a single CSS @keyframes animation per LINE, not per word.
// Words stagger via animation-delay on each <span>.
const SplitText = memo(function SplitText({
  text,
  baseDelay = 0,
}: {
  text: string
  baseDelay?: number
}) {
  const lines = text.split('\n')
  let globalWord = 0

  return (
    <>
      {lines.map((line, li) => (
        <span key={li} className="block overflow-hidden">
          {line.split(' ').map((word) => {
            const delay = baseDelay + globalWord++ * 0.07
            return (
              <span
                key={word + delay}
                className="inline-block mr-[0.22em]"
                style={{
                  animation: `word-rise 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}s both`,
                }}
              >
                {word}
              </span>
            )
          })}
        </span>
      ))}
    </>
  )
})

// ── Magnetic arrow button (self-contained motion values) ──────
const MagneticButton = memo(function MagneticButton({
  children,
  onClick,
  className,
}: {
  children: React.ReactNode
  onClick: () => void
  className?: string
}) {
  const ref = useRef<HTMLButtonElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 160, damping: 20, mass: 0.3 })
  const sy = useSpring(y, { stiffness: 160, damping: 20, mass: 0.3 })

  const handleMove = useCallback((e: React.MouseEvent) => {
    if (!ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width  / 2) * 0.4)
    y.set((e.clientY - r.top  - r.height / 2) * 0.4)
  }, [x, y])

  const handleLeave = useCallback(() => { x.set(0); y.set(0) }, [x, y])

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: sx, y: sy }}
      whileTap={{ scale: 0.9 }}
      className={className}
    >
      {children}
    </motion.button>
  )
})

export default function HeroSlider() {
  const [[page, dir], setPage] = useState([0, 0])
  const [paused,   setPaused]  = useState(false)
  const [progress, setProgress] = useState(0)
  const timerRef  = useRef<ReturnType<typeof setInterval>>()
  const progRef   = useRef<ReturnType<typeof setInterval>>()
  const rafRef    = useRef<number>(0)
  const reduced   = useReducedMotion()

  // ── Mouse parallax — RAF-throttled ──
  const mouseX  = useMotionValue(0)
  const mouseY  = useMotionValue(0)
  // Light spring — not too aggressive to keep GPU happy
  const pxSpring = useSpring(mouseX, { stiffness: 40, damping: 18, mass: 0.5 })
  const pySpring = useSpring(mouseY, { stiffness: 40, damping: 18, mass: 0.5 })
  // Orb moves at half speed of parallax bg (defined at top-level — no Rules of Hooks violation)
  const orbX = useTransform(pxSpring, (v) => v * 0.5)
  const orbY = useTransform(pySpring, (v) => v * 0.5)
  // BG parallax in px (subtle — avoids compositing issues)
  const bgX  = useTransform(pxSpring, (v) => v * 14)
  const bgY  = useTransform(pySpring, (v) => v * 8)

  const idx   = ((page % slides.length) + slides.length) % slides.length
  const slide = slides[idx]

  const startTimer = useCallback(() => {
    clearInterval(timerRef.current)
    clearInterval(progRef.current)
    setProgress(0)
    const step = 100 / (DURATION / 50)
    progRef.current = setInterval(() => setProgress((p) => Math.min(p + step, 100)), 50)
    timerRef.current = setInterval(() => setPage(([p]) => [p + 1, 1]), DURATION)
  }, [])

  useEffect(() => {
    if (!paused) startTimer()
    else { clearInterval(timerRef.current); clearInterval(progRef.current) }
    return () => { clearInterval(timerRef.current); clearInterval(progRef.current) }
  }, [paused, startTimer])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft')  go(-1)
      if (e.key === 'ArrowRight') go(1)
    }
    if (paused) window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [paused]) // eslint-disable-line

  // RAF-throttled mouse handler — avoids layout thrashing on every pixel
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    cancelAnimationFrame(rafRef.current)
    const cX = e.clientX
    const cY = e.clientY
    rafRef.current = requestAnimationFrame(() => {
      const r = (e.currentTarget as HTMLElement).getBoundingClientRect()
      mouseX.set(((cX - r.left) / r.width  - 0.5) * 2)
      mouseY.set(((cY - r.top)  / r.height - 0.5) * 2)
    })
  }, [mouseX, mouseY])

  function go(d: number) { setPage(([p]) => [p + d, d]); startTimer() }

  function goTo(i: number) {
    const diff = i - idx
    setPage(([p]) => [p + diff, diff > 0 ? 1 : -1])
    startTimer()
  }

  return (
    <>
      {/* word-rise keyframe injected once — no per-element JS animation */}
      <style>{`
        @keyframes word-rise {
          from { opacity: 0; transform: translateY(60%); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <section
        id="hero"
        className="relative h-screen overflow-hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => {
          setPaused(false)
          mouseX.set(0)
          mouseY.set(0)
          cancelAnimationFrame(rafRef.current)
        }}
        onMouseMove={handleMouseMove}
      >
        {/* ── Background slides ──────────────────────────── */}
        <AnimatePresence initial={false}>
          <motion.div
            key={page}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            // Simple opacity cross-fade — no scale, no blur → GPU friendly
            transition={{ duration: 1.0, ease: 'easeInOut' }}
            className="absolute inset-0"
            style={{ willChange: 'opacity' }}
          >
            {/* Bg image — only x/y transform from parallax (single compositing layer) */}
            <motion.div
              className="absolute inset-[-5%] bg-cover bg-center"
              style={{
                backgroundImage: `url(${slide.image})`,
                x: reduced ? 0 : bgX,
                y: reduced ? 0 : bgY,
                willChange: 'transform',
              }}
            >
              {/* Ken Burns — separate child so it composites independently */}
              {!reduced && (
                <motion.div
                  className="absolute inset-0"
                  initial={{ scale: 1 }}
                  animate={{ scale: 1.06 }}
                  transition={{ duration: (DURATION / 1000) + 2, ease: 'linear' }}
                  style={{ willChange: 'transform' }}
                />
              )}
            </motion.div>

            {/* Overlays — plain CSS, zero JS */}
            <div className="absolute inset-0 bg-gradient-to-b from-brown-950/65 via-brown-950/25 to-brown-950/70" />
            <div className="absolute inset-0 bg-gradient-to-r from-brown-950/45 via-transparent to-transparent" />
          </motion.div>
        </AnimatePresence>

        {/* ── Single ambient orb (CSS animation, no JS per-frame) ── */}
        {!reduced && (
          <motion.div
            aria-hidden
            className="absolute w-[500px] h-[500px] rounded-full pointer-events-none"
            style={{
              top: '5%',
              left: '55%',
              background: 'radial-gradient(circle, rgba(196,136,90,0.07) 0%, transparent 65%)',
              x: orbX,
              y: orbY,
              willChange: 'transform',
            }}
          />
        )}

        {/* ── Content ────────────────────────────────────── */}
        <div className="relative z-10 flex items-center h-full pt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="max-w-2xl"
            >
              {/* Eyebrow */}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-3 mb-5"
              >
                <span className="w-8 h-px bg-brown-300 inline-block" />
                <span className="text-brown-300 text-xs font-semibold uppercase tracking-[0.3em]">
                  {slide.eyebrow}
                </span>
              </motion.div>

              {/* Title — CSS word-rise (no per-word motion.span overhead) */}
              <h1 className="font-serif italic text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.08] drop-shadow-xl mb-5">
                <SplitText text={slide.title} baseDelay={0.18} />
              </h1>

              {/* Caption */}
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="text-brown-200/80 text-base sm:text-lg max-w-lg mb-8"
              >
                {slide.caption}
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.75, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap gap-4"
              >
                <a href={slide.href} className="btn-primary group">
                  {slide.cta}
                  <ArrowRight
                    size={18}
                    weight="bold"
                    className="group-hover:translate-x-1.5 transition-transform duration-300"
                  />
                </a>
                <a href="#reservation" className="btn-outline">Reservar Mesa</a>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── Nav arrows (magnetic) ──────────────────────── */}
        {[
          { d: -1, Icon: CaretLeft,  pos: 'left-4 lg:left-8' },
          { d:  1, Icon: CaretRight, pos: 'right-4 lg:right-8' },
        ].map(({ d, Icon, pos }) => (
          <div key={d} className={`hidden sm:flex absolute top-0 bottom-0 items-center ${pos} z-20`}>
            <MagneticButton
              onClick={() => go(d)}
              className="w-11 h-11 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center hover:bg-brown-300/25 hover:border-brown-300/40 transition-colors duration-200"
            >
              <Icon size={20} weight="bold" />
            </MagneticButton>
          </div>
        ))}

        {/* ── Dots ──────────────────────────────────────── */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Slide ${i + 1}`}
              className="cursor-pointer p-1"
            >
              <motion.div
                animate={{ width: i === idx ? 26 : 6, opacity: i === idx ? 1 : 0.35 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="h-[3px] rounded-full bg-brown-300"
              />
            </button>
          ))}
        </div>

        {/* ── Slide counter ─────────────────────────────── */}
        <div className="absolute bottom-20 right-8 z-20 hidden lg:flex items-center gap-3">
          <div className="w-px h-6 bg-brown-700" />
          <div className="text-xs font-mono">
            <AnimatePresence mode="wait">
              <motion.span
                key={idx}
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 10, opacity: 0 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="text-brown-300 font-bold inline-block"
              >
                {String(idx + 1).padStart(2, '0')}
              </motion.span>
            </AnimatePresence>
            <span className="text-brown-600 mx-1">/</span>
            <span className="text-brown-600">{String(slides.length).padStart(2, '0')}</span>
          </div>
        </div>

        {/* ── Progress bar ──────────────────────────────── */}
        <div className="absolute bottom-0 inset-x-0 h-[2px] bg-brown-900/50 z-20">
          <motion.div
            className="h-full origin-left"
            style={{ background: 'linear-gradient(90deg, #c4885a, #e8c090)' }}
            animate={{ scaleX: progress / 100 }}
            transition={{ duration: 0, ease: 'linear' }}
          />
        </div>
      </section>
    </>
  )
}
