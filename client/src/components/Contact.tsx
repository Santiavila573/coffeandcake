import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { MapPin, Phone, EnvelopeSimple, Clock, PaperPlaneTilt, User, ChatCenteredText } from '@phosphor-icons/react'
import axios from 'axios'
import toast from 'react-hot-toast'
import type { ContactForm } from '../types'

const INFO = [
  { icon: MapPin,          label: 'Dirección', value: 'Calle del Café 42, Colonia Centro\nCiudad de México, CDMX' },
  { icon: Clock,           label: 'Horarios',  value: 'Lun – Vie: 7:00 am – 9:00 pm\nSáb – Dom: 8:00 am – 10:00 pm' },
  { icon: Phone,           label: 'Teléfono',  value: '+52 55 1234 5678' },
  { icon: EnvelopeSimple,  label: 'Email',     value: 'hola@coffeeandcake.mx' },
]

const fadeUp = { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22,1,0.36,1] } } }
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } }

export default function Contact() {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<ContactForm>()

  const onSubmit = async (data: ContactForm) => {
    try {
      const res = await axios.post<{ message: string }>('/api/contact', data)
      toast.success(res.data.message)
      reset()
    } catch {
      toast.error('Error al enviar. Intenta de nuevo.')
    }
  }

  return (
    <section id="contact" className="section-pad bg-brown-950 relative overflow-hidden">
      {/* Ambient bottom glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[60%] h-64 opacity-20"
        style={{ background: 'radial-gradient(ellipse at center bottom, rgba(196,136,90,0.25) 0%, transparent 70%)' }}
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
            Contacto
          </motion.p>
          <motion.h2 variants={fadeUp} className="section-title">
            Estamos aquí<br />
            <span className="text-gradient">para escucharte.</span>
          </motion.h2>
          <motion.div variants={fadeUp} className="divider" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-5"
          >
            <h3 className="font-serif text-2xl text-brown-50 font-semibold mb-6">Encuéntranos</h3>

            {INFO.map(({ icon: Icon, label, value }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ x: 6 }}
                className="glass rounded-xl p-4 flex gap-4 cursor-default group"
              >
                <motion.div
                  whileHover={{ rotate: 12, scale: 1.1 }}
                  className="w-10 h-10 rounded-xl bg-brown-300/15 flex items-center justify-center flex-shrink-0"
                >
                  <Icon size={18} weight="duotone" className="text-brown-300" />
                </motion.div>
                <div>
                  <p className="text-brown-300 text-xs font-semibold uppercase tracking-wider mb-0.5">{label}</p>
                  <p className="text-brown-300 text-sm whitespace-pre-line group-hover:text-brown-200 transition-colors duration-200">{value}</p>
                </div>
              </motion.div>
            ))}

            {/* Google Maps Embed */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="rounded-2xl overflow-hidden h-64 mt-6 border border-brown-800/40 relative group"
            >
              <div className="absolute inset-0 bg-brown-900/20 mix-blend-color pointer-events-none transition-opacity duration-500 group-hover:opacity-0 z-10" />
              <iframe
                title="Ubicación"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d120412.33649692424!2d-99.21315809774653!3d19.4326077!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85ce0026db097507%3A0x54061076265ee841!2sMexico%20City%2C%20CDMX%2C%20Mexico!5e0!3m2!1sen!2smx!4v1700000000000!5m2!1sen!2smx"
                width="100%"
                height="100%"
                className="border-0 grayscale-[0.5] contrast-75 opacity-80 group-hover:grayscale-0 group-hover:contrast-100 group-hover:opacity-100 transition-all duration-700"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </motion.div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <form onSubmit={handleSubmit(onSubmit)} className="glass rounded-3xl p-8 space-y-5">
              <h3 className="font-serif text-xl text-brown-50 font-semibold">Envíanos un mensaje</h3>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-brown-400 text-sm mb-1.5">Nombre *</label>
                  <div className="relative">
                    <User size={14} weight="duotone" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brown-500" />
                    <input
                      {...register('name', { required: 'Nombre requerido' })}
                      placeholder="Tu nombre"
                      className={`input pl-9 ${errors.name ? 'border-red-500/60' : ''}`}
                    />
                  </div>
                  {errors.name && (
                    <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="text-red-400 text-xs mt-1">
                      {errors.name.message}
                    </motion.p>
                  )}
                </div>
                <div>
                  <label className="block text-brown-400 text-sm mb-1.5">Correo *</label>
                  <div className="relative">
                    <EnvelopeSimple size={14} weight="duotone" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brown-500" />
                    <input
                      {...register('email', { required: 'Correo requerido', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Correo inválido' } })}
                      type="email"
                      placeholder="tu@correo.com"
                      className={`input pl-9 ${errors.email ? 'border-red-500/60' : ''}`}
                    />
                  </div>
                  {errors.email && (
                    <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="text-red-400 text-xs mt-1">
                      {errors.email.message}
                    </motion.p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-brown-400 text-sm mb-1.5">Asunto</label>
                <input
                  {...register('subject')}
                  placeholder="¿En qué podemos ayudarte?"
                  className="input"
                />
              </div>

              <div>
                <label className="block text-brown-400 text-sm mb-1.5">Mensaje *</label>
                <div className="relative">
                  <ChatCenteredText size={14} weight="duotone" className="absolute left-3.5 top-3.5 text-brown-500" />
                  <textarea
                    {...register('message', { required: 'Mensaje requerido' })}
                    rows={5}
                    placeholder="Escribe tu mensaje…"
                    className={`input pl-9 resize-none ${errors.message ? 'border-red-500/60' : ''}`}
                  />
                </div>
                {errors.message && (
                  <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="text-red-400 text-xs mt-1">
                    {errors.message.message}
                  </motion.p>
                )}
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: isSubmitting ? 1 : 1.02, boxShadow: '0 8px 24px rgba(196,136,90,0.3)' }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary w-full justify-center py-4 disabled:opacity-60"
              >
                <PaperPlaneTilt size={18} weight="bold" />
                {isSubmitting ? (
                  <motion.span animate={{ opacity: [1, 0.5, 1] }} transition={{ repeat: Infinity, duration: 1 }}>
                    Enviando…
                  </motion.span>
                ) : (
                  'Enviar Mensaje'
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
