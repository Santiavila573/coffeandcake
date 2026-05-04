export interface MenuItem {
  id: string
  category: string
  name: string
  description: string
  price: number
  image: string
  badge: string | null
}

export interface CartItem extends MenuItem {
  quantity: number
}

export type MenuCategory = 'all' | 'cafe' | 'pasteles' | 'bebidas' | 'brunch'

export interface ReservationForm {
  name: string
  email: string
  phone: string
  date: string
  time: string
  guests: number
  notes?: string
}

export interface ContactForm {
  name: string
  email: string
  subject?: string
  message: string
}

export interface Order {
  id: string
  items: CartItem[]
  customerName: string
  customerEmail: string
  notes?: string
  subtotal: number
  tax: number
  total: number
  status: string
  estimatedTime: string
  createdAt: string
}
