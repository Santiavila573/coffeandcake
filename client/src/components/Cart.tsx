import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, Minus, Trash, ShoppingBag, Package, ArrowRight } from '@phosphor-icons/react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { useCartStore, selectTotal, selectItemCount } from '../store/cartStore'
import type { Order } from '../types'

const TAX_RATE = 0.16

export default function Cart() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, clearCart } = useCartStore()
  const total = useCartStore(selectTotal)
  const itemCount = useCartStore(selectItemCount)
  const [step, setStep] = useState<'cart' | 'checkout'>('cart')
  const [form, setForm] = useState({ name: '', email: '', notes: '' })
  const [placing, setPlacing] = useState(false)
  const [order, setOrder] = useState<Order | null>(null)

  const tax = total * TAX_RATE
  const grandTotal = total + tax

  async function placeOrder() {
    if (!form.name || !form.email) { toast.error('Nombre y correo requeridos'); return }
    setPlacing(true)
    try {
      const res = await axios.post<{ data: Order; message: string }>('/api/orders', {
        items,
        customerName: form.name,
        customerEmail: form.email,
        notes: form.notes,
      })
      setOrder(res.data.data)
      clearCart()
      setStep('cart')
    } catch {
      toast.error('Error al realizar el pedido.')
    } finally {
      setPlacing(false)
    }
  }

  function handleClose() {
    closeCart()
    setTimeout(() => { setStep('cart'); setOrder(null) }, 400)
  }

  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />
        )}
      </AnimatePresence>

      {/* Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 35 }}
            className="fixed right-0 top-0 bottom-0 z-[70] w-full sm:max-w-sm md:max-w-md bg-brown-950 border-l border-brown-800/40 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-4 sm:py-5 border-b border-brown-800/40">
              <div className="flex items-center gap-3">
                <ShoppingBag size={24} weight="duotone" className="text-brown-300" />
                <h2 className="font-serif text-xl font-semibold text-brown-50">
                  {step === 'cart' ? 'Tu Pedido' : 'Finalizar Pedido'}
                </h2>
                {itemCount > 0 && step === 'cart' && (
                  <span className="w-6 h-6 bg-brown-300 text-brown-950 text-xs font-bold rounded-full flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </div>
              <button type="button" onClick={handleClose} aria-label="Cerrar carrito" className="w-9 h-9 flex items-center justify-center rounded-lg text-brown-500 hover:text-brown-300 hover:bg-brown-800/50 active:scale-95 transition-all touch-manipulation">
                <X size={24} weight="bold" />
              </button>
            </div>

            {/* Confirmed order */}
            {order && (
              <div className="flex-1 flex flex-col items-center justify-center px-6 text-center space-y-4">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}>
                  <Package size={64} weight="duotone" className="text-green-400 mx-auto" />
                </motion.div>
                <h3 className="font-serif text-2xl text-brown-50">¡Pedido Confirmado!</h3>
                <code className="bg-brown-800/60 text-brown-300 font-mono px-4 py-2 rounded-xl text-sm">{order.id}</code>
                <p className="text-brown-400 text-sm">Tiempo estimado: <span className="text-brown-300 font-semibold">{order.estimatedTime}</span></p>
                <p className="text-brown-400 text-sm">Total: <span className="text-brown-300 font-bold text-lg">${order.total.toFixed(2)}</span></p>
                <button onClick={handleClose} className="btn-primary mt-4">
                  ¡Listo!
                </button>
              </div>
            )}

            {/* Cart items */}
            {!order && step === 'cart' && (
              <>
                <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 space-y-3 hide-scrollbar">
                  {items.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-center space-y-3 py-16">
                      <ShoppingBag size={64} weight="duotone" className="text-brown-700 opacity-50" />
                      <p className="text-brown-500">Tu carrito está vacío.</p>
                      <button onClick={handleClose} className="btn-outline text-sm">
                        Explorar el Menú
                      </button>
                    </div>
                  ) : (
                    <AnimatePresence>
                      {items.map((item) => (
                        <motion.div
                          key={item.id}
                          layout
                          initial={{ opacity: 0, x: 30 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 30, height: 0, marginBottom: 0 }}
                          transition={{ duration: 0.25 }}
                          className="glass rounded-xl p-3 flex gap-3"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-brown-100 font-medium text-sm truncate">{item.name}</p>
                            <p className="text-brown-300 font-bold">${item.price.toFixed(2)}</p>
                            <div className="flex items-center gap-2 mt-2">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="w-8 h-8 rounded-lg bg-brown-800 text-brown-300 hover:bg-brown-700 active:scale-95 flex items-center justify-center transition-all touch-manipulation"
                                aria-label="Reducir cantidad"
                              >
                                <Minus size={14} weight="bold" />
                              </button>
                              <span className="text-brown-100 text-sm w-7 text-center font-semibold">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="w-8 h-8 rounded-lg bg-brown-800 text-brown-300 hover:bg-brown-700 active:scale-95 flex items-center justify-center transition-all touch-manipulation"
                                aria-label="Aumentar cantidad"
                              >
                                <Plus size={14} weight="bold" />
                              </button>
                            </div>
                          </div>
                          <div className="flex flex-col items-end justify-between">
                            <button
                              onClick={() => removeItem(item.id)}
                              className="w-8 h-8 flex items-center justify-center rounded-lg text-brown-600 hover:text-red-400 hover:bg-red-400/10 active:scale-95 transition-all touch-manipulation"
                              aria-label="Eliminar producto"
                            >
                              <Trash size={16} />
                            </button>
                            <span className="text-brown-200 text-sm font-bold">
                              ${(item.price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  )}
                </div>

                {/* Summary + checkout */}
                {items.length > 0 && (
                  <div className="px-4 sm:px-6 py-4 sm:py-5 border-t border-brown-800/40 space-y-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between text-brown-400">
                        <span>Subtotal</span>
                        <span>${total.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-brown-400">
                        <span>IVA (16%)</span>
                        <span>${tax.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-brown-100 font-bold text-base border-t border-brown-800/40 pt-2">
                        <span>Total</span>
                        <span className="text-brown-300 text-lg">${grandTotal.toFixed(2)}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={clearCart}
                        className="flex-shrink-0 px-3 py-2.5 rounded-xl bg-brown-800/50 text-brown-400 hover:bg-brown-800 transition-colors text-sm"
                      >
                        Vaciar
                      </button>
                      <motion.button
                        onClick={() => setStep('checkout')}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="btn-primary flex-1 justify-center"
                      >
                        Finalizar Pedido <ArrowRight size={18} weight="bold" />
                      </motion.button>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Checkout form */}
            {!order && step === 'checkout' && (
              <>
                <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 hide-scrollbar">
                  <p className="text-brown-400 text-sm">Ingresa tus datos para confirmar el pedido.</p>

                  <div>
                    <label className="block text-brown-400 text-sm mb-1.5">Nombre *</label>
                    <input
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      placeholder="Tu nombre"
                      className="input"
                    />
                  </div>
                  <div>
                    <label className="block text-brown-400 text-sm mb-1.5">Correo electrónico *</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      placeholder="tu@correo.com"
                      className="input"
                    />
                  </div>
                  <div>
                    <label className="block text-brown-400 text-sm mb-1.5">Notas del pedido</label>
                    <textarea
                      rows={3}
                      value={form.notes}
                      onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                      placeholder="Instrucciones especiales, alergias…"
                      className="input resize-none"
                    />
                  </div>

                  {/* Order summary */}
                  <div className="glass rounded-xl p-4 space-y-1.5 text-sm">
                    {items.map((i) => (
                      <div key={i.id} className="flex justify-between text-brown-400">
                        <span>{i.name} × {i.quantity}</span>
                        <span>${(i.price * i.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                    <div className="border-t border-brown-700/40 pt-1.5 flex justify-between font-bold text-brown-100">
                      <span>Total (con IVA)</span>
                      <span className="text-brown-300">${grandTotal.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <div className="px-4 sm:px-6 py-4 sm:py-5 border-t border-brown-800/40 flex gap-2 pb-[calc(1rem+env(safe-area-inset-bottom))]">
                  <button
                    onClick={() => setStep('cart')}
                    className="px-4 py-2.5 rounded-xl bg-brown-800/50 text-brown-400 hover:bg-brown-800 transition-colors text-sm"
                  >
                    Atrás
                  </button>
                  <motion.button
                    onClick={placeOrder}
                    disabled={placing}
                    whileHover={{ scale: placing ? 1 : 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="btn-primary flex-1 justify-center disabled:opacity-60"
                  >
                    {placing ? 'Procesando…' : `Confirmar · $${grandTotal.toFixed(2)}`}
                  </motion.button>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
