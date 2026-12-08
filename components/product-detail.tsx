'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check, Heart, Minus, Plus, ShieldCheck, ShoppingBag, Star, Truck } from 'lucide-react'
import { formatPrice, type Product } from '@/lib/products'
import { useStore } from '@/components/store-provider'
import { ProductCard } from '@/components/product-card'
import { products } from '@/lib/products'

const reviewExamples = [
  { name: 'Олена М.', date: '12 травня 2026', text: 'Зручний формат і зрозумілий склад. Замовлення отримала швидко.', rating: 5 },
  { name: 'Ірина К.', date: '28 квітня 2026', text: 'Брала вперше, сподобалося паковання та якість. Буду замовляти ще.', rating: 5 },
  { name: 'Марія С.', date: '04 квітня 2026', text: 'Все добре, товар відповідає опису. Дякую за швидку доставку.', rating: 4 },
]

export function ProductDetail({ product }: { product: Product }) {
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]?.label ?? '')
  const [quantity, setQuantity] = useState(1)
  const [saved, setSaved] = useState(false)
  const [activeSection, setActiveSection] = useState('Опис')
  const { addToCart } = useStore()
  const variant = product.variants.find((item) => item.label === selectedVariant) ?? product.variants[0]
  const relatedProducts = products.filter((item) => item.id !== product.id && item.category === product.category).slice(0, 3)

  function addSelectedToCart() {
    for (let index = 0; index < quantity; index += 1) addToCart(product.id, selectedVariant)
  }

  function goToSection(section: string) {
    setActiveSection(section)
    document.getElementById(section === 'Опис' ? 'description' : section === 'Характеристики' ? 'characteristics' : 'reviews')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <main className="product-page shell">
      <div className="breadcrumbs"><Link href="/">Головна</Link><span>/</span><Link href="/catalog">Каталог</Link><span>/</span><span>{product.category}</span></div>
      <Link href="/catalog" className="back-link"><ArrowLeft aria-hidden="true" /> До каталогу</Link>
      <section className="product-detail-grid">
        <div className="detail-gallery"><div className="detail-image-wrap"><span className="detail-image-index">SPICY / ITEM {String(products.findIndex((item) => item.id === product.id) + 1).padStart(2, '0')}</span><Image src={product.image} alt={product.imageAlt} fill priority sizes="(max-width: 760px) 100vw, 52vw" /></div><span className="detail-image-caption">Зображення товару наведене для ознайомлення</span></div>
        <div className="product-info">
          <span className="eyebrow">{product.brand} <span className="eyebrow-divider">/</span> {product.category}</span>
          <h1>{product.name}</h1>
          <a className="rating-link" href="#reviews"><span className="rating-stars" aria-label={`Рейтинг ${product.rating} з 5`}><Star aria-hidden="true" /><Star aria-hidden="true" /><Star aria-hidden="true" /><Star aria-hidden="true" /><Star aria-hidden="true" /></span><strong>{product.rating.toFixed(1)}</strong><span>({product.reviews} відгуків)</span></a>
          <p className="product-detail-description">{product.description}</p>
          <div className="variant-picker"><div className="option-label"><strong>Оберіть формат</strong><span>{product.variants.length} варіанти</span></div><div className="variant-options">{product.variants.map((item) => <button key={item.label} type="button" className={`variant-option${selectedVariant === item.label ? ' selected' : ''}`} onClick={() => setSelectedVariant(item.label)} aria-pressed={selectedVariant === item.label}><span>{item.label}</span><strong>{formatPrice(item.price)}</strong>{selectedVariant === item.label && <Check aria-hidden="true" />}</button>)}</div></div>
          <div className="purchase-row"><div className="detail-price"><strong>{formatPrice(variant?.price ?? product.price)}</strong>{product.oldPrice && selectedVariant === product.variants[product.variants.length - 1]?.label && <del>{formatPrice(product.oldPrice)}</del>}</div><div className="quantity-stepper" aria-label="Кількість товару"><button type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Зменшити кількість"><Minus aria-hidden="true" /></button><span aria-live="polite">{quantity}</span><button type="button" onClick={() => setQuantity((value) => Math.min(10, value + 1))} aria-label="Збільшити кількість"><Plus aria-hidden="true" /></button></div></div>
          <div className="product-actions"><button type="button" className="button-primary add-product-button" onClick={addSelectedToCart}><ShoppingBag aria-hidden="true" /> Додати в кошик <ArrowRight aria-hidden="true" /></button><button type="button" className={`detail-favorite${saved ? ' is-saved' : ''}`} onClick={() => setSaved((value) => !value)} aria-label={saved ? 'Прибрати з обраного' : 'Додати в обране'} aria-pressed={saved}><Heart aria-hidden="true" /></button></div>
          <div className="purchase-assurances"><span><Truck aria-hidden="true" /> Доставка по Україні</span><span><ShieldCheck aria-hidden="true" /> Безпечне оформлення</span></div>
          <p className="supplement-disclaimer">Дієтична добавка. Не є лікарським засобом. Перед застосуванням ознайомтеся з рекомендаціями виробника.</p>
        </div>
      </section>

      <nav className="product-section-nav" aria-label="Інформація про товар">{['Опис', 'Характеристики', 'Відгуки'].map((section) => <button type="button" key={section} className={activeSection === section ? 'active' : ''} onClick={() => goToSection(section)}>{section}{section === 'Відгуки' && <span>{product.reviews}</span>}</button>)}</nav>
      <div className="product-information-grid">
        <section id="description" className="product-description-section"><span className="eyebrow">Коротко про товар</span><h2>Просто про важливе.</h2><p>{product.description}</p><p>Інформація про склад, спосіб використання та застереження вказана виробником на пакованні. Якщо маєте запитання щодо застосування, порадьтеся з лікарем або фармацевтом.</p></section>
        <section id="characteristics" className="product-characteristics"><span className="eyebrow">Деталі</span><h2>Характеристики</h2><dl>{product.details.map((detail) => <div key={detail.label}><dt>{detail.label}</dt><dd>{detail.value}</dd></div>)}</dl></section>
      </div>
      <section id="reviews" className="reviews-section"><div className="reviews-heading"><div><span className="eyebrow">Думка покупців</span><h2>Відгуки <span>{product.reviews}</span></h2></div><div className="reviews-score"><strong>{product.rating.toFixed(1)}</strong><span className="rating-stars" aria-label={`Рейтинг ${product.rating} з 5`}><Star aria-hidden="true" /><Star aria-hidden="true" /><Star aria-hidden="true" /><Star aria-hidden="true" /><Star aria-hidden="true" /></span><small>Демонстраційний приклад відгуків</small></div></div><div className="review-grid">{reviewExamples.map((review) => <article className="review-card" key={review.name}><div className="review-card-top"><strong>{review.name}</strong><span>{review.date}</span></div><span className="rating-stars" aria-label={`${review.rating} з 5 зірок`}>{Array.from({ length: review.rating }).map((_, index) => <Star aria-hidden="true" key={index} />)}</span><p>{review.text}</p></article>)}</div></section>
      {relatedProducts.length > 0 && <section className="related-section"><div className="section-heading"><div><span className="eyebrow">Може стати у пригоді</span><h2>Ще трохи турботи.</h2></div><Link href="/catalog" className="text-link">До каталогу <ArrowRight aria-hidden="true" /></Link></div><div className="product-grid related-grid">{relatedProducts.map((item) => <ProductCard key={item.id} product={item} />)}</div></section>}
    </main>
  )
}
