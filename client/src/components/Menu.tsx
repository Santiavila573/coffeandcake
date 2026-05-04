import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion'
import { useQuery } from '@tanstack/react-query'
import { MagnifyingGlass, ShoppingBag, CircleNotch, Plus, Star, X } from '@phosphor-icons/react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { useCartStore } from '../store/cartStore'
import type { MenuItem, MenuCategory } from '../types'

import ProductModal from './ProductModal'

const CATEGORIES: { id: MenuCategory; label: string; emoji: string }[] = [
  { id: 'all',      label: 'Todo',     emoji: '✨' },
  { id: 'cafe',     label: 'Café',     emoji: '☕' },
  { id: 'pasteles', label: 'Pasteles', emoji: '🍰' },
  { id: 'bebidas',  label: 'Bebidas',  emoji: '🥤' },
  { id: 'brunch',   label: 'Brunch',   emoji: '🥐' },
]

const BADGE_COLORS: Record<string, string> = {
  Popular: 'bg-amber-500/20 text-amber-300 border border-amber-500/30',
  Nuevo:   'bg-green-500/20  text-green-300  border border-green-500/30',
  Estrella:'bg-purple-500/20 text-purple-300 border border-purple-500/30',
  Chef:    'bg-blue-500/20   text-blue-300   border border-blue-500/30',
}

function MenuCard({ item, onSelect }: { item: MenuItem; onSelect: () => void }) {
  const addItem = useCartStore((s) => s.addItem)
  const openCart = useCartStore((s) => s.openCart)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useTransform(y, [-0.5, 0.5], [8, -8])
  const rotateY = useTransform(x, [-0.5, 0.5], [-8, 8])
  const glowX   = useTransform(x, [-0.5, 0.5], ['0%', '100%'])
  const glowY   = useTransform(y, [-0.5, 0.5], ['0%', '100%'])

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left) / r.width - 0.5)
    y.set((e.clientY - r.top) / r.height - 0.5)
  }

  function handleLeave() { x.set(0); y.set(0) }

  function handleAdd(e: React.MouseEvent) {
    e.stopPropagation()
    addItem(item)
    openCart()
    toast.success(`${item.name} añadido al carrito`, {
      icon: '☕',
    })
  }

  return (
    <motion.div
      onClick={onSelect}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', transformPerspective: 1200 }}
      whileHover={{ y: -8, z: 20, scale: 1.02 }}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 10 }}
      transition={{ duration: 0.5, type: 'spring', bounce: 0.3 }}
      className="relative glass rounded-[2rem] overflow-hidden group cursor-pointer border border-brown-700/30 hover:border-brown-400/50 shadow-lg hover:shadow-2xl hover:shadow-brown-900/50 transition-colors duration-500 flex flex-col h-full"
    >
      {/* Glow */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300 z-10"
        style={{
          background: `radial-gradient(circle at ${glowX} ${glowY}, rgba(196,136,90,0.15) 0%, transparent 70%)`,
        }}
      />

      {/* Image */}
      <div className="relative overflow-hidden aspect-video sm:aspect-[4/3] shrink-0">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brown-950 via-brown-950/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />

        {item.badge && (
          <span className={`badge absolute top-4 left-4 backdrop-blur-md shadow-sm ${BADGE_COLORS[item.badge] ?? 'bg-brown-500/20 text-brown-300'}`}>
            {item.badge}
          </span>
        )}

        {/* Quick-add overlay */}
        <motion.button
          onClick={handleAdd}
          initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
          whileHover={{ scale: 1.1, rotate: 0 }}
          whileTap={{ scale: 0.9 }}
          className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 group-hover:rotate-0 transition-all duration-300 w-11 h-11 bg-brown-300 hover:bg-brown-200 text-brown-950 rounded-2xl flex items-center justify-center shadow-xl z-20"
        >
          <Plus size={24} weight="bold" />
        </motion.button>
      </div>

      {/* Body */}
      <div className="relative p-5 lg:p-6 flex flex-col flex-1 justify-between bg-gradient-to-b from-transparent to-brown-950/80">
        <div className="mb-4">
          <h3 className="font-serif text-brown-50 font-bold text-lg lg:text-xl leading-tight group-hover:text-brown-300 transition-colors duration-300">{item.name}</h3>
          <p className="text-brown-400/90 text-sm mt-2 line-clamp-2 leading-relaxed">{item.description}</p>
        </div>

        <div className="flex items-end justify-between pt-3 border-t border-brown-800/40">
          <div>
            <div className="flex items-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} weight="fill" className="text-amber-400" />
              ))}
            </div>
            <span className="font-bold text-brown-100 text-xl lg:text-2xl">${item.price.toFixed(2)}</span>
          </div>

          <motion.button
            onClick={handleAdd}
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(196,136,90,1)', color: '#1a0e07', borderColor: 'rgba(196,136,90,1)' }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-1.5 px-3.5 py-2.5 bg-brown-800/60 border border-brown-700/50 text-brown-300 text-xs font-bold rounded-xl transition-all duration-300 z-20 shadow-sm"
          >
            <ShoppingBag size={18} weight="duotone" />
            <span className="hidden sm:inline">Añadir</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

const fadeUp = { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22,1,0.36,1] } } }
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } }

export default function Menu() {
  const [category, setCategory] = useState<MenuCategory>('all')
  const [search, setSearch]     = useState('')
  const [debounced, setDebounced] = useState('')
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null)

  useEffect(() => {
    const t = setTimeout(() => setDebounced(search), 350)
    return () => clearTimeout(t)
  }, [search])

  const { data = [], isLoading } = useQuery<MenuItem[]>({
    queryKey: ['menu', category, debounced],
    queryFn: async () => {
      const p = new URLSearchParams()
      if (category !== 'all') p.set('category', category)
      if (debounced) p.set('search', debounced)
      const res = await axios.get<{ data: MenuItem[] }>(`/api/menu?${p}`)
      return res.data.data
    },
  })

  const handleCategory = useCallback((cat: MenuCategory) => {
    setCategory(cat)
    setSearch('')
    
    // Scroll automatically to the menu section when clicking a category title
    const target = document.getElementById('menu')
    if (target) {
      const offset = 80 // Navbar height
      const targetPos = target.getBoundingClientRect().top + window.scrollY - offset
      window.scrollTo({ top: targetPos, behavior: 'smooth' })
    }
  }, [])

  return (
    <section id="menu" className="section-pad bg-brown-900/30">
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
            Nuestro Menú
          </motion.p>
          <motion.h2 variants={fadeUp} className="section-title">
            Elaborado con amor,<br />
            <span className="text-gradient">servido con pasión.</span>
          </motion.h2>
          <motion.div variants={fadeUp} className="divider" />
        </motion.div>

        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 mb-10"
        >
          {/* Search */}
          <div className="relative flex-1 max-w-sm">
            <MagnifyingGlass size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brown-500" />
            <input
              type="text"
              placeholder="Buscar producto…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input pl-10"
            />
          </div>

          {/* Category tabs */}
          <div className="flex gap-2 flex-wrap">
            {CATEGORIES.map((cat) => (
              <motion.button
                key={cat.id}
                onClick={() => handleCategory(cat.id)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  category === cat.id
                    ? 'bg-brown-300 text-brown-950'
                    : 'bg-brown-800/50 text-brown-300 hover:bg-brown-700/50'
                }`}
              >
                {cat.emoji} {cat.label}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Grid */}
        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <CircleNotch size={32} className="animate-spin text-brown-300" />
          </div>
        ) : data.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 text-brown-500"
          >
            <MagnifyingGlass size={48} className="mx-auto mb-4 opacity-40" />
            <p className="text-lg">No se encontraron productos.</p>
          </motion.div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            <AnimatePresence mode="popLayout">
              {data.map((item) => (
                <MenuCard key={item.id} item={item} onSelect={() => setSelectedItem(item)} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Product Modal */}
      {selectedItem && (
        <ProductModal item={selectedItem} onClose={() => setSelectedItem(null)} />
      )}
    </section>
  )
}
