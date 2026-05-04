import { useRef, useEffect, useState } from 'react'
import { motion, useInView, useMotionValue, useTransform, animate, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { Leaf, Medal, Heart, Users, X } from '@phosphor-icons/react'

const stats = [
  { value: 9, suffix: '+', label: 'Años de experiencia' },
  { value: 50000, suffix: '+', label: 'Clientes felices' },
  { value: 12, suffix: '', label: 'Países de origen' },
  { value: 4.9, suffix: '★', label: 'Calificación promedio' },
]

const values = [
  {
    icon: Leaf,
    title: 'Sostenibilidad',
    desc: 'Granos de comercio justo. Empaque biodegradable. Huella de carbono cero.',
    longDesc: 'Trabajamos directamente con productores para asegurar pagos justos y prácticas agrícolas sostenibles. Todos nuestros empaques son 100% compostables y nuestras instalaciones operan con energía renovable, minimizando nuestra huella de carbono al máximo.'
  },
  {
    icon: Medal,
    title: 'Calidad Premium',
    desc: 'Baristas Q-Grader certificados. Control de calidad en cada preparación.',
    longDesc: 'Nuestro equipo está formado por expertos apasionados. Cada lote de café es evaluado rigurosamente y nuestras recetas son perfeccionadas hasta alcanzar un perfil de sabor inigualable. Tu satisfacción es nuestra principal métrica de éxito.'
  },
  {
    icon: Heart,
    title: 'Pasión Artesanal',
    desc: 'Recetas propias desarrolladas durante años de experimentación.',
    longDesc: 'Nuestros pasteles y bebidas son el resultado de infinitas pruebas y ajustes. Utilizamos únicamente ingredientes naturales, sin conservadores, priorizando siempre el sabor auténtico y la frescura diaria en todos nuestros productos y servicios.'
  },
  {
    icon: Users,
    title: 'Comunidad',
    desc: 'Más que una cafetería, somos el punto de encuentro de la colonia.',
    longDesc: 'Apoyamos a artistas locales exponiendo sus obras y organizamos eventos culturales periódicamente. Fomentamos un espacio seguro e inclusivo donde las ideas fluyen tan libremente como nuestro café. Ofrecemos servicios de catering para tus eventos importantes.'
  },
]

function Counter({ to, suffix, decimals = 0 }: { to: number; suffix: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const count = useMotionValue(0)
  const rounded = useTransform(count, (v) =>
    decimals > 0 ? v.toFixed(decimals) : Math.round(v).toLocaleString()
  )
  const isInView = useInView(ref, { once: true, amount: 0.6 })

  useEffect(() => {
    if (!isInView) return
    const ctrl = animate(count, to, { duration: 2.2, ease: [0.22, 1, 0.36, 1] })
    return ctrl.stop
  }, [isInView, count, to])

  return (
    <span ref={ref}>
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  )
}

const fadeUp = {
  hidden: { opacity: 0, y: 32, filter: 'blur(8px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
}

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

export default function About() {
  const ref = useRef(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.15 })
  const [selectedService, setSelectedService] = useState<(typeof values)[0] | null>(null)

  // Scroll-linked parallax on image
  const { scrollYProgress: imgProgress } = useScroll({
    target: imageRef,
    offset: ['start end', 'end start'],
  })
  const rawY   = useTransform(imgProgress, [0, 1], [60, -60])
  const rawScale = useTransform(imgProgress, [0, 0.5, 1], [1.05, 1, 0.97])
  const parallaxY   = useSpring(rawY,    { stiffness: 60, damping: 20 })
  const parallaxScale = useSpring(rawScale, { stiffness: 60, damping: 20 })

  return (
    <section id="about" className="section-pad bg-brown-950 overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          variants={stagger}
          className="text-center mb-16"
        >
          <motion.p variants={fadeUp} className="text-brown-300 text-sm font-semibold uppercase tracking-[0.2em] mb-3">
            Nuestra Historia
          </motion.p>
          <motion.h2 variants={fadeUp} className="section-title">
            Más que café,<br />
            <span className="text-gradient">una experiencia.</span>
          </motion.h2>
          <motion.div variants={fadeUp} className="divider" />
          <motion.p variants={fadeUp} className="section-subtitle">
            Desde 2015 creamos momentos memorables con cada taza y cada pastel.
          </motion.p>
        </motion.div>

        {/* Main grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Image — scroll parallax */}
          <motion.div
            ref={imageRef}
            initial={{ opacity: 0, x: -50, filter: 'blur(16px)' }}
            whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5]">
              <motion.img
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=900&q=85"
                alt="Interior de Coffee and Cake"
                className="w-full h-full object-cover"
                loading="lazy"
                style={{ y: parallaxY, scale: parallaxScale }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brown-950/60 to-transparent" />
              {/* Shimmer highlight on image */}
              <motion.div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.04) 50%, transparent 60%)',
                  backgroundSize: '300% 100%',
                }}
                animate={{ backgroundPosition: ['100% 0', '-100% 0'] }}
                transition={{ duration: 4, ease: 'linear', repeat: Infinity, repeatDelay: 2 }}
              />
            </div>

            {/* Floating badge — top right */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, type: 'spring', stiffness: 280, damping: 18 }}
              animate={{ y: [0, -8, 0] }}
              className="absolute -right-6 top-12 glass rounded-2xl p-4 shadow-2xl shadow-brown-950/60"
            >
              <p className="font-serif text-3xl font-bold text-brown-300">9+</p>
              <p className="text-brown-400 text-xs mt-0.5">años de pasión</p>
            </motion.div>

            {/* Floating badge — bottom left */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5, rotate: 10 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.65, type: 'spring', stiffness: 280, damping: 18 }}
              animate={{ y: [0, 8, 0] }}
              className="absolute -left-6 bottom-16 glass rounded-2xl p-4 shadow-2xl shadow-brown-950/60"
            >
              <p className="font-serif text-2xl font-bold text-brown-300">4.9★</p>
              <p className="text-brown-400 text-xs mt-0.5">+5 000 reseñas</p>
            </motion.div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
            className="space-y-6"
          >
            <motion.h3 variants={fadeUp} className="font-serif text-2xl md:text-3xl xl:text-4xl font-bold text-brown-50">
              Un rincón acogedor nacido de una pasión genuina.
            </motion.h3>
            <motion.p variants={fadeUp} className="text-brown-400 leading-relaxed">
              Coffee &amp; Cake nació del sueño de crear un lugar donde el tiempo se detiene.
              Desde nuestras primeras mesas, cada visitante encontró en nosotros un hogar lejos de casa.
            </motion.p>
            <motion.p variants={fadeUp} className="text-brown-400 leading-relaxed">
              Seleccionamos granos de origen único en Colombia, Etiopía y Guatemala, combinados
              con recetas artesanales de pasteles que cambian con las estaciones del año.
            </motion.p>
            <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {values.map((val, i) => {
                const { icon: Icon, title, desc } = val
                return (
                  <motion.div
                    key={title}
                    onClick={() => setSelectedService(val)}
                    initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
                    whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{ y: -4, scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="glass rounded-xl p-4 space-y-1.5 cursor-pointer group relative overflow-hidden"
                  >
                    {/* Hover shimmer sweep */}
                    <motion.div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-500"
                      style={{
                        background: 'linear-gradient(105deg, transparent 40%, rgba(196,136,90,0.06) 50%, transparent 60%)',
                      }}
                    />
                    <div className="flex items-center gap-2">
                      <motion.div whileHover={{ rotate: 15, scale: 1.2 }} transition={{ type: 'spring', stiffness: 400 }}>
                        <Icon size={18} weight="duotone" className="text-brown-300" />
                      </motion.div>
                      <span className="text-brown-100 text-sm font-semibold">{title}</span>
                    </div>
                    <p className="text-brown-500 text-xs leading-relaxed">{desc}</p>
                    <motion.span
                      className="text-brown-400 text-[10px] uppercase font-semibold mt-2 inline-flex items-center gap-1"
                      whileHover={{ x: 4 }}
                      transition={{ type: 'spring', stiffness: 400 }}
                    >
                      Ver más →
                    </motion.span>
                  </motion.div>
                )
              })}
            </motion.div>
            <motion.div variants={fadeUp}>
              <a href="#menu" className="btn-primary">Explorar el Menú</a>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={stagger}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {stats.map((s) => (
            <motion.div
              key={s.label}
              variants={fadeUp}
              className="glass rounded-2xl p-6 text-center"
            >
              <p className="font-serif text-3xl md:text-4xl xl:text-5xl font-bold text-brown-300 mb-2">
                <Counter to={s.value} suffix={s.suffix} decimals={s.value % 1 !== 0 ? 1 : 0} />
              </p>
              <p className="text-brown-500 text-sm">{s.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Service Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedService(null)}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-brown-950/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: '100%' }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full sm:max-w-xl lg:max-w-2xl bg-brown-900 border-t sm:border border-brown-700/50 rounded-t-3xl sm:rounded-2xl shadow-2xl max-h-[88dvh] sm:max-h-[80vh] flex flex-col"
            >
              {/* Drag handle — mobile only */}
              <div className="sm:hidden flex justify-center pt-3 pb-1 shrink-0">
                <div className="w-10 h-1 rounded-full bg-brown-700" />
              </div>

              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-brown-950/50 hover:bg-brown-800 text-brown-300 rounded-full transition-colors"
                aria-label="Cerrar"
              >
                <X size={20} />
              </button>

              {/* Scrollable content */}
              <div className="overflow-y-auto hide-scrollbar p-5 sm:p-8 lg:p-10">
                <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                  <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-2xl bg-brown-800/50 flex items-center justify-center shrink-0">
                    {selectedService && (() => { const Icon = selectedService.icon; return <Icon size={24} className="text-brown-300" weight="duotone" /> })()}
                  </div>
                  <h2 className="font-serif text-xl sm:text-3xl lg:text-4xl font-bold text-brown-50 pr-10">{selectedService?.title}</h2>
                </div>

                <div className="space-y-4">
                  <p className="text-brown-300 text-sm sm:text-base leading-relaxed">
                    {selectedService.longDesc}
                  </p>
                  <div className="pt-4 mt-2 border-t border-brown-800/50 pb-[env(safe-area-inset-bottom)]">
                    <p className="text-sm text-brown-500 italic">
                      Contáctanos si deseas más información o tienes alguna duda específica sobre nuestros servicios.
                    </p>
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
