import { motion, AnimatePresence } from 'framer-motion'
import { CalendarBlank, Clock, Users, User, EnvelopeSimple, Phone, ChatCenteredText, CheckCircle, Sparkle } from '@phosphor-icons/react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import type { ReservationForm } from '../types'

const TIME_SLOTS = [
  '08:00','08:30','09:00','09:30','10:00','10:30',
  '11:00','11:30','12:00','12:30','13:00','13:30',
  '14:00','14:30','15:00','15:30','16:00','16:30',
  '17:00','17:30','18:00','18:30','19:00','19:30',
  '20:00','20:30','21:00',
]

const today = new Date().toISOString().split('T')[0]

const fadeUp = { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22,1,0.36,1] } } }
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } }

const INFO_CARDS = [
  { icon: Clock,        title: 'Horarios',     body: 'Lun–Vie: 7:00 am – 9:00 pm\nSáb–Dom: 8:00 am – 10:00 pm' },
  { icon: Users,        title: 'Capacidad',    body: 'Hasta 20 personas. Para grupos grandes contáctanos directamente.' },
  { icon: CalendarBlank,title: 'Anticipación', body: 'Puedes reservar con hasta 30 días de anticipación.' },
]

export default function Reservation() {
  const [confirmed, setConfirmed] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
  } = useForm<ReservationForm>({ defaultValues: { guests: 2 } })

  const selectedTime = watch('time')

  const onSubmit = async (data: ReservationForm) => {
    try {
      const res = await axios.post<{ data: { id: string }; message: string }>('/api/reservations', data)
      setConfirmed(res.data.data.id)
      toast.success(res.data.message)
      reset()
    } catch {
      toast.error('Error al reservar. Por favor intenta de nuevo.')
    }
  }

  return (
    <section id="reservation" className="section-pad bg-brown-900/30 relative overflow-hidden">
      {/* Decorative gradient orb */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-20"
        style={{ background: 'radial-gradient(circle, rgba(196,136,90,0.3) 0%, transparent 70%)' }}
      />

      <div className="max-w-6xl mx-auto relative">

        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={stagger}
          className="text-center mb-14"
        >
          <motion.p variants={fadeUp} className="text-brown-300 text-sm font-semibold uppercase tracking-[0.2em] mb-3">
            Reservaciones
          </motion.p>
          <motion.h2 variants={fadeUp} className="section-title">
            Reserva tu mesa<br />
            <span className="text-gradient">en minutos.</span>
          </motion.h2>
          <motion.div variants={fadeUp} className="divider" />
          <motion.p variants={fadeUp} className="section-subtitle">
            Asegura tu espacio y llega sin esperas. Confirmación inmediata.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          {/* Info sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 space-y-6"
          >
            {INFO_CARDS.map(({ icon: Icon, title, body }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ x: 6 }}
                className="glass rounded-2xl p-5 flex gap-4 cursor-default"
              >
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  className="w-10 h-10 rounded-xl bg-brown-300/15 flex items-center justify-center flex-shrink-0"
                >
                  <Icon size={20} weight="duotone" className="text-brown-300" />
                </motion.div>
                <div>
                  <p className="text-brown-100 font-semibold text-sm mb-1">{title}</p>
                  <p className="text-brown-500 text-sm whitespace-pre-line">{body}</p>
                </div>
              </motion.div>
            ))}

            {/* Decoration image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="rounded-2xl overflow-hidden aspect-video hidden lg:block relative group"
            >
              <img
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&q=80"
                alt="Mesa lista para reservar"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brown-950/60 to-transparent" />
            </motion.div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3"
          >
            <AnimatePresence mode="wait">
              {confirmed ? (
                <motion.div
                  key="confirmed"
                  initial={{ scale: 0.85, opacity: 0, y: 20 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.85, opacity: 0, y: -20 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  className="glass rounded-3xl p-10 text-center space-y-4"
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -30 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 16, delay: 0.1 }}
                  >
                    <CheckCircle size={64} weight="duotone" className="text-green-400 mx-auto" />
                  </motion.div>
                  <h3 className="font-serif text-2xl text-brown-50">¡Reservación Confirmada!</h3>
                  <p className="text-brown-400">Tu código de reserva es:</p>
                  <motion.code
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="block bg-brown-800/60 text-brown-300 font-mono text-xl px-6 py-3 rounded-xl"
                  >
                    {confirmed}
                  </motion.code>
                  <p className="text-brown-500 text-sm">Te hemos enviado los detalles a tu correo.</p>
                  <motion.button
                    onClick={() => setConfirmed(null)}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="btn-primary mt-4"
                  >
                    Nueva Reservación
                  </motion.button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit(onSubmit)}
                  className="glass rounded-3xl p-8 space-y-6"
                >
                  <div className="flex items-center gap-2">
                    <Sparkle size={20} weight="duotone" className="text-brown-300" />
                    <h3 className="font-serif text-xl text-brown-50 font-semibold">Datos de la reserva</h3>
                  </div>

                  {/* Name + Email */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <motion.div whileFocus={{ scale: 1.01 }}>
                      <label className="block text-brown-400 text-sm mb-1.5">Nombre completo *</label>
                      <div className="relative">
                        <User size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brown-500" />
                        <input
                          {...register('name', { required: 'Nombre requerido' })}
                          placeholder="Tu nombre"
                          className={`input pl-10 ${errors.name ? 'border-red-500/60' : ''}`}
                        />
                      </div>
                      {errors.name && (
                        <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="text-red-400 text-xs mt-1">
                          {errors.name.message}
                        </motion.p>
                      )}
                    </motion.div>
                    <div>
                      <label className="block text-brown-400 text-sm mb-1.5">Correo electrónico *</label>
                      <div className="relative">
                        <EnvelopeSimple size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brown-500" />
                        <input
                          {...register('email', { required: 'Correo requerido', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Correo inválido' } })}
                          type="email"
                          placeholder="tu@correo.com"
                          className={`input pl-10 ${errors.email ? 'border-red-500/60' : ''}`}
                        />
                      </div>
                      {errors.email && (
                        <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="text-red-400 text-xs mt-1">
                          {errors.email.message}
                        </motion.p>
                      )}
                    </div>
                  </div>

                  {/* Phone + Guests */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-brown-400 text-sm mb-1.5">Teléfono</label>
                      <div className="relative">
                        <Phone size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brown-500" />
                        <input
                          {...register('phone')}
                          placeholder="+52 55 0000 0000"
                          className="input pl-10"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-brown-400 text-sm mb-1.5">Número de personas *</label>
                      <div className="relative">
                        <Users size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brown-500" />
                        <select
                          {...register('guests', { required: true, valueAsNumber: true })}
                          className="input pl-10 appearance-none"
                        >
                          {[1,2,3,4,5,6,7,8,10,12,15,20].map((n) => (
                            <option key={n} value={n}>{n} {n === 1 ? 'persona' : 'personas'}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Date + Time */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-brown-400 text-sm mb-1.5">Fecha *</label>
                      <div className="relative">
                        <CalendarBlank size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brown-500" />
                        <input
                          {...register('date', { required: 'Fecha requerida' })}
                          type="date"
                          min={today}
                          className={`input pl-10 ${errors.date ? 'border-red-500/60' : ''}`}
                        />
                      </div>
                      {errors.date && (
                        <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="text-red-400 text-xs mt-1">
                          {errors.date.message}
                        </motion.p>
                      )}
                    </div>
                    <div>
                      <label className="block text-brown-400 text-sm mb-1.5">Hora *</label>
                      <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto pr-1 hide-scrollbar">
                        {TIME_SLOTS.map((t) => (
                          <label key={t} className="cursor-pointer">
                            <input {...register('time', { required: 'Hora requerida' })} type="radio" value={t} className="sr-only" />
                            <motion.span
                              whileHover={{ scale: 1.08 }}
                              whileTap={{ scale: 0.94 }}
                              className={`block text-xs px-2.5 py-1 rounded-lg transition-all duration-200 ${
                                selectedTime === t
                                  ? 'bg-brown-300 text-brown-950 font-semibold shadow-md shadow-brown-300/20'
                                  : 'bg-brown-800/50 text-brown-400 hover:bg-brown-700/50'
                              }`}
                            >
                              {t}
                            </motion.span>
                          </label>
                        ))}
                      </div>
                      {errors.time && (
                        <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="text-red-400 text-xs mt-1">
                          {errors.time.message}
                        </motion.p>
                      )}
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="block text-brown-400 text-sm mb-1.5">Notas especiales</label>
                    <div className="relative">
                      <ChatCenteredText size={18} className="absolute left-3.5 top-3.5 text-brown-500" />
                      <textarea
                        {...register('notes')}
                        rows={3}
                        placeholder="Alergias, celebraciones, preferencias de mesa…"
                        className="input pl-10 resize-none"
                      />
                    </div>
                  </div>

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: isSubmitting ? 1 : 1.02, boxShadow: '0 8px 24px rgba(196,136,90,0.3)' }}
                    whileTap={{ scale: 0.98 }}
                    className="btn-primary w-full justify-center py-4 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <motion.span
                        animate={{ opacity: [1, 0.5, 1] }}
                        transition={{ repeat: Infinity, duration: 1 }}
                      >
                        Reservando…
                      </motion.span>
                    ) : (
                      'Confirmar Reservación'
                    )}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
