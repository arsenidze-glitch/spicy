import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'

export const metadata: Metadata = { title: 'Замовлення оформлено', robots: { index: false, follow: false }, alternates: { canonical: '/order-success' } }

export default function OrderSuccessPage() {
  return <main className="checkout-page shell"><div className="breadcrumbs"><Link href="/">Головна</Link><span>/</span><span>Підтвердження</span></div><section className="order-success" aria-labelledby="success-title"><span className="success-icon"><Check aria-hidden="true" /></span><span className="eyebrow">Демонстраційне оформлення</span><h1 id="success-title">Дякуємо за турботу про себе.</h1><p>Ваш frontend-сценарій завершено. Це демонстраційна сторінка: замовлення не було надіслано, платіж не проведено, а введені дані не зберігалися.</p><Link href="/catalog" className="button-primary">Повернутися до каталогу <ArrowRight aria-hidden="true" /></Link></section></main>
}
