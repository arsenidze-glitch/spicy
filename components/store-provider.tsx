'use client'

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowRight, Check, X } from 'lucide-react'
import { products } from '@/lib/products'
import { formatPrice } from '@/lib/products'

type CartLine = { productId: string; quantity: number; variantLabel: string }
type CartEntry = CartLine & { product: (typeof products)[number]; unitPrice: number; lineTotal: number }
type CartNotice = { productId: string; variantLabel: string; quantity: number } | null

type StoreContextValue = {
  items: CartLine[]
  entries: CartEntry[]
  count: number
  subtotal: number
  addToCart: (productId: string, variantLabel?: string, quantity?: number, origin?: HTMLElement) => void
  updateQuantity: (productId: string, variantLabel: string, quantity: number) => void
  removeFromCart: (productId: string, variantLabel: string) => void
  clearCart: () => void
}

const StoreContext = createContext<StoreContextValue | null>(null)

function flyProductToCart(productImage: string, origin?: HTMLElement) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const cart = document.querySelector<HTMLElement>('[data-cart-target]')
  const source = origin?.closest('.product-card')?.querySelector('img')
    ?? document.querySelector<HTMLElement>('.detail-image-wrap img')
  if (!cart || !source) return

  const start = source.getBoundingClientRect()
  const end = cart.getBoundingClientRect()
  const image = document.createElement('img')
  image.src = productImage
  image.alt = ''
  Object.assign(image.style, {
    position: 'fixed', left: `${start.left}px`, top: `${start.top}px`, width: `${Math.max(54, Math.min(start.width, 110))}px`,
    height: `${Math.max(54, Math.min(start.height, 110))}px`, objectFit: 'contain', padding: '8px', borderRadius: '14px',
    background: 'var(--paper)', border: '1px solid var(--border)', boxShadow: '0 12px 35px rgb(23 55 60 / 18%)',
    zIndex: '100', pointerEvents: 'none',
  })
  document.body.append(image)
  const x = end.left + end.width / 2 - start.left - start.width / 2
  const y = end.top + end.height / 2 - start.top - start.height / 2
  const animation = image.animate([
    { transform: 'translate(0, 0) scale(1)', opacity: 1 },
    { transform: `translate(${x * 0.55}px, ${y * 0.55 - 36}px) scale(.58)`, opacity: .9, offset: .7 },
    { transform: `translate(${x}px, ${y}px) scale(.12)`, opacity: 0 },
  ], { duration: 620, easing: 'cubic-bezier(.2,.7,.25,1)' })
  animation.onfinish = () => image.remove()
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLine[]>([])
  const [notice, setNotice] = useState<CartNotice>(null)
  const pathname = usePathname()
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])
  useEffect(() => { setNotice(null) }, [pathname])

  const entries = items.flatMap((item) => {
    const product = products.find((candidate) => candidate.id === item.productId)
    if (!product) return []
    const variant = product.variants.find((candidate) => candidate.label === item.variantLabel)
    const unitPrice = variant?.price ?? product.price
    return [{ ...item, product, unitPrice, lineTotal: unitPrice * item.quantity }]
  })
  const count = items.reduce((total, item) => total + item.quantity, 0)
  const subtotal = entries.reduce((total, entry) => total + entry.lineTotal, 0)

  function addToCart(productId: string, variantLabel?: string, quantity = 1, origin?: HTMLElement) {
    const product = products.find((candidate) => candidate.id === productId)
    if (!product) return
    const selectedVariant = product.variants.find((variant) => variant.label === variantLabel) ?? product.variants[0]
    const label = selectedVariant?.label ?? 'Стандартний варіант'
    const safeQuantity = Math.max(1, Math.min(10, Math.floor(quantity)))
    setItems((current) => {
      const existing = current.find((item) => item.productId === productId && item.variantLabel === label)
      return existing
        ? current.map((item) => item.productId === productId && item.variantLabel === label ? { ...item, quantity: item.quantity + safeQuantity } : item)
        : [...current, { productId, quantity: safeQuantity, variantLabel: label }]
    })
    flyProductToCart(product.image, origin)
    setNotice({ productId, variantLabel: label, quantity: safeQuantity })
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setNotice(null), 9000)
  }

  function updateQuantity(productId: string, variantLabel: string, quantity: number) {
    if (quantity < 1) return removeFromCart(productId, variantLabel)
    setItems((current) => current.map((item) => item.productId === productId && item.variantLabel === variantLabel ? { ...item, quantity: Math.min(10, quantity) } : item))
  }

  function removeFromCart(productId: string, variantLabel: string) {
    setItems((current) => current.filter((item) => !(item.productId === productId && item.variantLabel === variantLabel)))
  }

  function clearCart() { setItems([]) }

  const noticeProduct = notice ? products.find((product) => product.id === notice.productId) : null

  return (
    <StoreContext.Provider value={{ items, entries, count, subtotal, addToCart, updateQuantity, removeFromCart, clearCart }}>
      {children}
      {notice && noticeProduct && <aside className="cart-toast" role="dialog" aria-label="Товар додано до кошика">
        <button className="cart-toast-close" type="button" onClick={() => setNotice(null)} aria-label="Закрити повідомлення"><X aria-hidden="true" /></button>
        <div className="cart-toast-top"><Image src={noticeProduct.image} alt={noticeProduct.imageAlt} width={60} height={60} /><span className="cart-toast-check"><Check aria-hidden="true" /></span><div><strong>Додано до кошика</strong><span>{notice.quantity} × {noticeProduct.name}</span><small>{notice.variantLabel} · {formatPrice(noticeProduct.variants.find((item) => item.label === notice.variantLabel)?.price ?? noticeProduct.price)}</small></div></div>
        <div className="cart-toast-actions"><Link href="/checkout" className="button-primary" onClick={() => setNotice(null)}>Оформити замовлення <ArrowRight aria-hidden="true" /></Link><button type="button" onClick={() => setNotice(null)}>Продовжити покупки</button></div>
      </aside>}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const context = useContext(StoreContext)
  if (!context) throw new Error('useStore must be used within StoreProvider')
  return context
}
