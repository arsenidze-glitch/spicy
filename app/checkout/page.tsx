import type { Metadata } from 'next'
import { CheckoutView } from '@/components/checkout-view'

export const metadata: Metadata = {
  title: 'Кошик і оформлення | Spicy',
  description: 'Перевірте кошик і заповніть демонстраційну форму оформлення замовлення.',
}

export default function CheckoutPage() {
  return <CheckoutView />
}
