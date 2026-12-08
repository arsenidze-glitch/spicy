import type { Metadata } from 'next'
import { CheckoutView } from '@/components/checkout-view'

export const metadata: Metadata = {
  title: 'Кошик і оформлення',
  description: 'Перевірте кошик і заповніть демонстраційну форму оформлення замовлення.',
  robots: { index: false, follow: false },
  alternates: { canonical: '/checkout' },
}

export default function CheckoutPage() {
  return <CheckoutView />
}
