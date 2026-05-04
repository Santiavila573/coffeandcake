import { motion, AnimatePresence } from 'framer-motion'
import { X, ShoppingBag, Star } from '@phosphor-icons/react'
import { useCartStore } from '../store/cartStore'
import toast from 'react-hot-toast'
import type { MenuItem } from '../types'

interface ProductModalProps {
  item: MenuItem | null
  onClose: () => void
}

export default function ProductModal({ item, onClose }: ProductModalProps) {
  const addItem = useCartStore((s) => s.addItem)
  const openCart = useCartStore((s) => s.openCart)

  function handleAdd() {
    if (!item) return
    addItem(item)
    openCart()
    toast.success(`${item.name} añadido al carrito`, {
      icon: '☕',
    })
    onClose()
  }

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key={item.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-brown-950/80 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: '100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full sm:max-w-3xl lg:max-w-4xl bg-brown-900 border-t sm:border border-brown-700/50 rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden flex flex-col sm:flex-row sm:h-[420px] lg:h-[480px] max-h-[92dvh] sm:max-h-none"
          >
            {/* Drag handle — mobile only */}
            <div className="sm:hidden flex justify-center pt-3 pb-1 shrink-0">
              <div className="w-10 h-1 rounded-full bg-brown-700" />
            </div>

            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 bg-brown-950/50 hover:bg-brown-800 text-brown-300 rounded-full transition-colors"
              aria-label="Cerrar"
            >
              <X size={20} weight="bold" />
            </button>

            {/* Image */}
            <div className="w-full sm:w-[45%] h-48 sm:h-full relative shrink-0">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brown-900 via-transparent to-transparent sm:hidden" />
              <div className="absolute inset-0 bg-gradient-to-r from-brown-900 via-transparent to-transparent hidden sm:block sm:from-transparent sm:via-transparent sm:to-brown-900" />
              {item.badge && (
                <span className="absolute top-4 left-4 px-3 py-1 bg-brown-950/80 text-brown-300 border border-brown-500/30 rounded-full text-xs font-semibold backdrop-blur-md">
                  {item.badge}
                </span>
              )}
            </div>

            {/* Content */}
            <div className="w-full sm:w-[55%] p-5 sm:p-8 flex flex-col overflow-hidden">
              <div className="flex-1 overflow-y-auto hide-scrollbar">
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} weight="fill" className="text-amber-400" />
                  ))}
                </div>
                <h2 className="font-serif text-brown-50 text-xl sm:text-3xl lg:text-4xl font-bold mb-2 sm:mb-3 pr-8">{item.name}</h2>
                <p className="text-brown-300 text-sm leading-relaxed mb-4 sm:mb-6">{item.description}</p>

                <div className="space-y-3">
                  <div>
                    <h3 className="text-brown-400 text-xs font-semibold uppercase tracking-wider mb-1.5">Ingredientes principales</h3>
                    <p className="text-brown-200 text-sm">
                      Seleccionados cuidadosamente para brindar el mejor sabor y calidad.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-brown-800/40 flex items-center justify-between gap-3 shrink-0 pb-[env(safe-area-inset-bottom)]">
                <span className="font-bold text-brown-100 text-2xl sm:text-3xl">${item.price.toFixed(2)}</span>
                <button
                  onClick={handleAdd}
                  className="flex items-center justify-center gap-2 px-4 py-3 sm:px-6 bg-brown-300 hover:bg-brown-200 active:scale-95 text-brown-950 font-bold rounded-xl transition-all shadow-lg text-sm touch-manipulation"
                >
                  <ShoppingBag size={20} weight="duotone" />
                  Añadir al carrito
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
