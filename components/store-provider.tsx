'use client'

import { createContext, useContext, useState, type ReactNode } from 'react'
import { products } from '@/lib/products'

type CartLine = {
  productId: string
  quantity: number
  variantLabel: string
}

type CartEntry = CartLine & {
  product: (typeof products)[number]
  unitPrice: number
  lineTotal: number
}

type StoreContextValue = {
  items: CartLine[]
  entries: CartEntry[]
  count: number
  subtotal: number
  addToCart: (productId: string, variantLabel?: string) => void
  updateQuantity: (productId: string, variantLabel: string, quantity: number) => void
  removeFromCart: (productId: string, variantLabel: string) => void
  clearCart: () => void
}

const StoreContext = createContext<StoreContextValue | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLine[]>([])

  const entries = items.flatMap((item) => {
    const product = products.find((candidate) => candidate.id === item.productId)
    if (!product) return []
    const variant = product.variants.find((candidate) => candidate.label === item.variantLabel)
    const unitPrice = variant?.price ?? product.price
    return [{ ...item, product, unitPrice, lineTotal: unitPrice * item.quantity }]
  })

  const count = items.reduce((total, item) => total + item.quantity, 0)
  const subtotal = entries.reduce((total, entry) => total + entry.lineTotal, 0)

  function addToCart(productId: string, variantLabel?: string) {
    const product = products.find((candidate) => candidate.id === productId)
    if (!product) return
    const selectedVariant = product.variants.find((variant) => variant.label === variantLabel) ?? product.variants[0]
    const label = selectedVariant?.label ?? 'Стандартний варіант'

    setItems((current) => {
      const existing = current.find((item) => item.productId === productId && item.variantLabel === label)
      if (existing) {
        return current.map((item) =>
          item.productId === productId && item.variantLabel === label
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      }
      return [...current, { productId, quantity: 1, variantLabel: label }]
    })
  }

  function updateQuantity(productId: string, variantLabel: string, quantity: number) {
    if (quantity < 1) {
      removeFromCart(productId, variantLabel)
      return
    }
    setItems((current) =>
      current.map((item) =>
        item.productId === productId && item.variantLabel === variantLabel
          ? { ...item, quantity }
          : item,
      ),
    )
  }

  function removeFromCart(productId: string, variantLabel: string) {
    setItems((current) =>
      current.filter((item) => !(item.productId === productId && item.variantLabel === variantLabel)),
    )
  }

  function clearCart() {
    setItems([])
  }

  return (
    <StoreContext.Provider value={{ items, entries, count, subtotal, addToCart, updateQuantity, removeFromCart, clearCart }}>
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const context = useContext(StoreContext)
  if (!context) throw new Error('useStore must be used within StoreProvider')
  return context
}
