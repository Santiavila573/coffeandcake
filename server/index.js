import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import { rateLimit } from 'express-rate-limit'

const app = express()
const PORT = process.env.PORT || 3001

// ── Middleware ──
app.use(helmet())
app.use(cors({ origin: ['http://localhost:5173', 'http://localhost:4173'], credentials: true }))
app.use(express.json())
app.use(morgan('dev'))
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 200, standardHeaders: true }))

// ── In-memory data ──
const menuItems = [
  // Café
  { id: 'c1', category: 'cafe', name: 'Espresso Clásico',       description: 'Shot doble de granos colombianos de altura, intenso y sedoso.',            price: 2.50, image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&q=80', badge: null },
  { id: 'c2', category: 'cafe', name: 'Cappuccino Artesanal',    description: 'Espresso, leche vaporizada y una capa suave de espuma cremosa.',            price: 3.80, image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80', badge: 'Popular' },
  { id: 'c3', category: 'cafe', name: 'Latte de Vainilla',       description: 'Latte signature con sirope de vainilla natural y arte latte.',              price: 4.20, image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&q=80', badge: null },
  { id: 'c4', category: 'cafe', name: 'Cold Brew 24h',           description: 'Café en frío de extracción lenta, suave y naturalmente dulce.',             price: 4.50, image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=600&q=80', badge: 'Nuevo' },
  { id: 'c5', category: 'cafe', name: 'Flat White',              description: 'Doble ristretto con microespuma de leche entera perfectamente texturizada.', price: 3.90, image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80', badge: null },
  { id: 'c6', category: 'cafe', name: 'Cortado Especial',        description: 'Espresso cortado con leche caliente en proporción 1:1 perfecta.',           price: 3.20, image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&q=80', badge: null },
  // Pasteles
  { id: 'p1', category: 'pasteles', name: 'Cheesecake de Frutos Rojos', description: 'Base crocante de galleta, relleno cremoso y coulis de frambuesa.',   price: 5.90, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80', badge: 'Estrella' },
  { id: 'p2', category: 'pasteles', name: 'Tarta de Chocolate Belga',   description: 'Chocolate 70% con ganache aterciopelada y crujiente de avellana.',   price: 6.50, image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=80', badge: 'Popular' },
  { id: 'p3', category: 'pasteles', name: 'Carrot Cake',                description: 'Zanahoria, canela, nueces y frosting de queso crema casero.',        price: 5.20, image: 'https://images.unsplash.com/photo-1568051243851-f9b136146e97?w=600&q=80', badge: null },
  { id: 'p4', category: 'pasteles', name: 'Croissant de Mantequilla',   description: 'Hojaldre francés con mantequilla AOP, horneado cada mañana.',        price: 3.20, image: 'https://images.unsplash.com/photo-1587536849024-cb8f0b7c5eeb?w=600&q=80', badge: null },
  { id: 'p5', category: 'pasteles', name: 'Tiramisú Clásico',           description: 'Café espresso, mascarpone y cacao puro importado de Italia.',        price: 6.80, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&q=80', badge: 'Nuevo' },
  { id: 'p6', category: 'pasteles', name: 'Tarta de Limón',             description: 'Crema de limón acidulada sobre base de galleta artesanal.',          price: 5.50, image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=600&q=80', badge: null },
  // Bebidas
  { id: 'b1', category: 'bebidas', name: 'Smoothie Tropical',  description: 'Mango, piña, maracuyá y leche de coco, sin azúcar añadida.',     price: 5.00, image: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=600&q=80', badge: null },
  { id: 'b2', category: 'bebidas', name: 'Matcha Latte',        description: 'Matcha ceremonial japonés con leche de avena vaporizada.',        price: 4.80, image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&q=80', badge: 'Popular' },
  { id: 'b3', category: 'bebidas', name: 'Limonada de Lavanda', description: 'Limón fresco, jarabe de lavanda y agua mineral con gas.',         price: 4.00, image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80', badge: null },
  { id: 'b4', category: 'bebidas', name: 'Chocolate Caliente',  description: 'Cacao belga 70% con leche entera, canela y crema batida fresca.', price: 4.50, image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=600&q=80', badge: null },
  // Brunch
  { id: 'br1', category: 'brunch', name: 'Avocado Toast',           description: 'Pan artesanal, aguacate, huevo pochado y microgreens.',          price: 8.50,  image: 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=600&q=80', badge: 'Popular' },
  { id: 'br2', category: 'brunch', name: 'Pancakes de Arándanos',   description: 'Torre esponjosa con arándanos frescos y miel artesanal.',        price: 9.00,  image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=600&q=80', badge: null },
  { id: 'br3', category: 'brunch', name: 'Bowl de Granola',         description: 'Yogur griego, granola casera, frutas de temporada y semillas.',  price: 7.20,  image: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=600&q=80', badge: null },
  { id: 'br4', category: 'brunch', name: 'Huevos Benedictinos',     description: 'Muffin inglés, jamón serrano, huevos pochados y holandesa.',     price: 11.50, image: 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=600&q=80', badge: 'Chef' },
]

const reservations = []
const messages = []
const orders = []

// ── Menu ──
app.get('/api/menu', (req, res) => {
  const { category, search } = req.query
  let items = [...menuItems]
  if (category && category !== 'all') items = items.filter(i => i.category === category)
  if (search) {
    const q = search.toString().toLowerCase()
    items = items.filter(i =>
      i.name.toLowerCase().includes(q) || i.description.toLowerCase().includes(q)
    )
  }
  res.json({ success: true, data: items, total: items.length })
})

app.get('/api/menu/:id', (req, res) => {
  const item = menuItems.find(i => i.id === req.params.id)
  if (!item) return res.status(404).json({ success: false, message: 'Producto no encontrado' })
  res.json({ success: true, data: item })
})

// ── Reservations ──
app.get('/api/reservations', (_req, res) => {
  res.json({ success: true, data: reservations })
})

app.post('/api/reservations', (req, res) => {
  const { name, email, phone, date, time, guests, notes } = req.body
  if (!name || !email || !date || !time || !guests) {
    return res.status(400).json({ success: false, message: 'Faltan campos requeridos' })
  }
  const reservation = {
    id: `RES-${Date.now()}`,
    name, email, phone: phone || '', date, time,
    guests: Number(guests), notes: notes || '',
    status: 'confirmed',
    createdAt: new Date().toISOString(),
  }
  reservations.push(reservation)
  console.log('📅 Reservación:', reservation.id, name, date, time)
  res.status(201).json({ success: true, data: reservation, message: '¡Reservación confirmada!' })
})

// ── Contact ──
app.post('/api/contact', (req, res) => {
  const { name, email, subject, message } = req.body
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: 'Faltan campos requeridos' })
  }
  const msg = {
    id: `MSG-${Date.now()}`,
    name, email, subject: subject || '', message,
    createdAt: new Date().toISOString(),
  }
  messages.push(msg)
  console.log('✉️  Mensaje de:', name, email)
  res.status(201).json({ success: true, message: '¡Mensaje recibido! Te responderemos pronto.' })
})

// ── Orders ──
app.post('/api/orders', (req, res) => {
  const { items, customerName, customerEmail, notes } = req.body
  if (!items?.length || !customerName || !customerEmail) {
    return res.status(400).json({ success: false, message: 'Datos del pedido incompletos' })
  }
  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0)
  const tax = subtotal * 0.16
  const total = Math.round((subtotal + tax) * 100) / 100
  const order = {
    id: `ORD-${Date.now()}`,
    items, customerName, customerEmail, notes: notes || '',
    subtotal: Math.round(subtotal * 100) / 100,
    tax: Math.round(tax * 100) / 100,
    total,
    status: 'received',
    estimatedTime: '20–30 min',
    createdAt: new Date().toISOString(),
  }
  orders.push(order)
  console.log('🛒 Pedido:', order.id, customerName, `$${total}`)
  res.status(201).json({ success: true, data: order, message: '¡Pedido recibido!' })
})

// ── Health ──
app.get('/api/health', (_req, res) =>
  res.json({ status: 'ok', uptime: process.uptime(), timestamp: new Date().toISOString() })
)

app.listen(PORT, () => {
  console.log(`\n☕ Coffee & Cake API`)
  console.log(`🚀 http://localhost:${PORT}`)
  console.log(`📋 /api/menu | /api/reservations | /api/contact | /api/orders\n`)
})
