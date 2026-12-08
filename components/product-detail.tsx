'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useMemo, useState, type FormEvent, type MouseEvent } from 'react'
import { ArrowLeft, ArrowRight, Check, ChevronLeft, ChevronRight, Heart, Minus, Plus, ShieldCheck, ShoppingBag, Star, Truck, X } from 'lucide-react'
import { formatPrice, slugify, type Product } from '@/lib/products'
import { useStore } from '@/components/store-provider'
import { ProductCard } from '@/components/product-card'
import { products } from '@/lib/products'

type Review = { name: string; date: string; text: string; rating: number }
const reviewSamples: Review[] = [
  { name: 'Олена М.', date: '12 травня 2026', text: 'Зручний формат і зрозумілий опис. Замовлення отримала швидко, паковання ціле.', rating: 5 },
  { name: 'Ірина К.', date: '28 квітня 2026', text: 'Брала вперше, сподобалася якість та інформація на сторінці. Буду замовляти ще.', rating: 5 },
  { name: 'Марія С.', date: '04 квітня 2026', text: 'Товар відповідає демонстраційному опису. Дякую за швидку доставку.', rating: 4 },
  { name: 'Наталія П.', date: '21 березня 2026', text: 'Зручний вибір варіанта та зрозуміле оформлення на сайті.', rating: 5 },
  { name: 'Світлана Р.', date: '08 березня 2026', text: 'Все добре, зручно порівнювати характеристики перед покупкою.', rating: 4 },
]

function Stars({ rating, label }: { rating: number; label: string }) {
  return <span className="rating-stars" aria-label={label}>{Array.from({ length: 5 }, (_, index) => <Star key={index} aria-hidden="true" className={index < Math.round(rating) ? 'star-filled' : ''} />)}</span>
}

export function ProductDetail({ product }: { product: Product }) {
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]?.label ?? '')
  const [quantity, setQuantity] = useState(1)
  const [saved, setSaved] = useState(false)
  const [activeImage, setActiveImage] = useState(0)
  const [galleryOpen, setGalleryOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('Опис')
  const [reviews, setReviews] = useState(reviewSamples)
  const [reviewPage, setReviewPage] = useState(1)
  const [reviewName, setReviewName] = useState('')
  const [reviewText, setReviewText] = useState('')
  const [reviewRating, setReviewRating] = useState(5)
  const [reviewMessage, setReviewMessage] = useState('')
  const { addToCart } = useStore()
  const variant = product.variants.find((item) => item.label === selectedVariant) ?? product.variants[0]
  const gallery = product.gallery?.length ? product.gallery : [product.image, product.image, product.image]
  const relatedProducts = products.filter((item) => item.id !== product.id && item.category === product.category).slice(0, 3)
  const reviewAverage = useMemo(() => reviews.reduce((total, review) => total + review.rating, 0) / Math.max(reviews.length, 1), [reviews])
  const reviewsPerPage = 3
  const totalReviewPages = Math.ceil(reviews.length / reviewsPerPage)
  const visibleReviews = reviews.slice((reviewPage - 1) * reviewsPerPage, reviewPage * reviewsPerPage)

  function goToSection(section: string) {
    setActiveSection(section)
    document.getElementById(section === 'Опис' ? 'description' : section === 'Характеристики' ? 'characteristics' : 'reviews')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function addSelectedToCart(event: MouseEvent<HTMLButtonElement>) {
    addToCart(product.id, selectedVariant, quantity, event.currentTarget)
  }

  function submitReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const newReview = { name: reviewName.trim(), date: new Date().toLocaleDateString('uk-UA', { day: '2-digit', month: 'long', year: 'numeric' }), text: reviewText.trim(), rating: reviewRating }
    setReviews((current) => [newReview, ...current])
    setReviewName('')
    setReviewText('')
    setReviewRating(5)
    setReviewPage(1)
    setReviewMessage('Дякуємо! Відгук додано до демонстраційного списку на цій сторінці.')
  }

  function moveGallery(direction: number) {
    setActiveImage((current) => (current + direction + gallery.length) % gallery.length)
  }

  return (
    <main className="product-page shell">
      <div className="breadcrumbs"><Link href="/">Головна</Link><span>/</span><Link href="/catalog">Каталог</Link><span>/</span><Link href={`/category/${slugify(product.category)}`}>{product.category}</Link><span>/</span><span>{product.name}</span></div>
      <Link href="/catalog" className="back-link"><ArrowLeft aria-hidden="true" /> До каталогу</Link>
      <section className="product-detail-grid">
        <div className="detail-gallery">
          <button type="button" className={`detail-image-wrap detail-image-zoom-${activeImage}`} onClick={() => setGalleryOpen(true)} aria-label="Відкрити збільшену галерею товару">
            <span className="detail-image-index">SPICY / ITEM {String(products.findIndex((item) => item.id === product.id) + 1).padStart(2, '0')}</span>
            <Image src={gallery[activeImage]} alt={product.imageAlt} fill priority loading="eager" sizes="(max-width: 760px) 100vw, 52vw" />
            <span className="gallery-expand">Збільшити фото</span>
          </button>
          <div className="detail-thumbnails" aria-label="Збільшені ракурси демонстраційного фото">{gallery.map((image, index) => <button type="button" className={`detail-thumbnail${activeImage === index ? ' selected' : ''}`} key={`${image}-${index}`} onClick={() => setActiveImage(index)} aria-label={`Показати фото ${index + 1}`} aria-pressed={activeImage === index}><Image src={image} alt="" fill sizes="78px" /></button>)}</div>
          <span className="detail-image-caption">Демонстраційне фото · оберіть мініатюру, щоб збільшити ракурс</span>
        </div>
        <div className="product-info">
          <span className="eyebrow">{product.brand} <span className="eyebrow-divider">/</span> {product.category}</span>
          <h1>{product.name}</h1>
          <a className="rating-link" href="#reviews" onClick={() => setActiveSection('Відгуки')}><Stars rating={reviewAverage} label={`Рейтинг ${reviewAverage.toFixed(1)} з 5`} /><strong>{reviewAverage.toFixed(1)}</strong><span>({reviews.length} відгуків)</span></a>
          <p className="product-detail-description">{product.description}</p>
          <div className="variant-picker"><div className="option-label"><strong>Оберіть формат / комплектацію</strong><span>{product.variants.length} варіанти</span></div><div className="variant-options">{product.variants.map((item) => <button key={item.label} type="button" className={`variant-option${selectedVariant === item.label ? ' selected' : ''}`} onClick={() => setSelectedVariant(item.label)} aria-pressed={selectedVariant === item.label}><span>{item.label}</span><strong>{formatPrice(item.price)}</strong>{selectedVariant === item.label && <Check aria-hidden="true" />}</button>)}</div></div>
          <div className="product-stock"><span className="stock-dot" /> {product.available === false ? 'Наразі немає в наявності' : 'Є в наявності'} <span>· демонстраційний статус</span></div>
          <div className="purchase-row"><div className="detail-price"><strong>{formatPrice(variant?.price ?? product.price)}</strong>{product.oldPrice && variant?.price === product.price && <del>{formatPrice(product.oldPrice)}</del>}</div><div className="quantity-stepper" aria-label="Кількість товару"><button type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Зменшити кількість"><Minus aria-hidden="true" /></button><span aria-live="polite">{quantity}</span><button type="button" onClick={() => setQuantity((value) => Math.min(10, value + 1))} aria-label="Збільшити кількість"><Plus aria-hidden="true" /></button></div></div>
          <div className="product-actions"><button type="button" className="button-primary add-product-button" onClick={addSelectedToCart}><ShoppingBag aria-hidden="true" /> Додати в кошик <ArrowRight aria-hidden="true" /></button><button type="button" className={`detail-favorite${saved ? ' is-saved' : ''}`} onClick={() => setSaved((value) => !value)} aria-label={saved ? 'Прибрати з обраного' : 'Додати в обране'} aria-pressed={saved}><Heart aria-hidden="true" /></button></div>
          <div className="product-contact"><strong>Є запитання? Напишіть нам у:</strong><div><a className="contact-telegram" href="https://t.me/" target="_blank" rel="noreferrer">Telegram</a><a className="contact-viber" href="viber://chat?number=%2B380000000000">Viber</a></div><span>Або зателефонуйте: (XXX) XXX-XX-XX</span></div>
          <div className="purchase-assurances"><span><Truck aria-hidden="true" /> Нова пошта по Україні</span><span><ShieldCheck aria-hidden="true" /> Демонстраційне оформлення</span></div>
          <p className="supplement-disclaimer">Дієтична добавка. Не є лікарським засобом. Перед застосуванням ознайомтеся з рекомендаціями виробника.</p>
        </div>
      </section>

      <nav className="product-section-nav" aria-label="Інформація про товар">{['Опис', 'Характеристики', 'Відгуки'].map((section) => <button type="button" key={section} className={activeSection === section ? 'active' : ''} onClick={() => goToSection(section)}>{section}{section === 'Відгуки' && <span>{reviews.length}</span>}</button>)}</nav>
      <section id="description" className="product-description-section product-description-flow"><span className="eyebrow">Коротко про товар</span><h2>Просто про важливе.</h2><aside id="characteristics" className="product-characteristics"><span className="eyebrow">Деталі</span><h3>Характеристики</h3><dl>{product.details.map((detail) => <div key={detail.label}><dt>{detail.label}</dt><dd>{detail.value}</dd></div>)}<div><dt>Варіант</dt><dd>{selectedVariant}</dd></div></dl></aside><div className="product-long-copy"><p>{product.description}</p><p>Формат товару, кількість та інші параметри обирайте відповідно до власних потреб. Уважно перевірте інформацію на пакованні перед використанням і зберігайте його згідно з рекомендаціями виробника.</p><h3>Що варто знати</h3><ul><li>Дивіться на склад, спосіб використання та застереження на пакованні.</li><li>Не перевищуйте рекомендації виробника та зберігайте товар у недоступному для дітей місці.</li><li>Якщо маєте запитання, проконсультуйтеся з лікарем або фармацевтом.</li></ul><p className="description-clear">Опис і характеристики на цій сторінці подані для демонстрації інтерфейсу. Дані про ціну, наявність і відгуки є умовними та потребують перевірки перед запуском магазину.</p></div></section>

      <section id="reviews" className="reviews-section"><div className="reviews-heading"><div><span className="eyebrow">Думка покупців</span><h2>Відгуки <span>{reviews.length}</span></h2></div><div className="reviews-score"><strong>{reviewAverage.toFixed(1)}</strong><Stars rating={reviewAverage} label={`Середня оцінка ${reviewAverage.toFixed(1)} з 5`} /><small>Демонстраційні відгуки · не є реальними</small></div></div>
        <div className="review-grid">{visibleReviews.map((review, index) => <article className="review-card" key={`${review.name}-${review.date}-${index}`}><div className="review-card-top"><strong>{review.name}</strong><time>{review.date}</time></div><Stars rating={review.rating} label={`${review.rating} з 5 зірок`} /><p>{review.text}</p></article>)}</div>
        {totalReviewPages > 1 && <nav className="review-pagination" aria-label="Сторінки відгуків"><button type="button" onClick={() => setReviewPage((page) => Math.max(1, page - 1))} disabled={reviewPage === 1} aria-label="Попередня сторінка"><ChevronLeft aria-hidden="true" /></button>{Array.from({ length: totalReviewPages }, (_, index) => index + 1).map((page) => <button key={page} type="button" className={reviewPage === page ? 'current' : ''} onClick={() => setReviewPage(page)} aria-current={reviewPage === page ? 'page' : undefined}>{page}</button>)}<button type="button" onClick={() => setReviewPage((page) => Math.min(totalReviewPages, page + 1))} disabled={reviewPage === totalReviewPages} aria-label="Наступна сторінка"><ChevronRight aria-hidden="true" /></button></nav>}
        <form className="review-form" onSubmit={submitReview}><div><span className="eyebrow">Ваша думка</span><h3>Залишити відгук</h3></div><label className="form-field"><span>Ваше ім’я</span><input value={reviewName} onChange={(event) => setReviewName(event.target.value)} maxLength={60} required placeholder="Як до вас звертатися?" /></label><fieldset className="review-rating"><legend>Ваша оцінка</legend><div>{[1, 2, 3, 4, 5].map((rating) => <button type="button" key={rating} className={rating <= reviewRating ? 'selected' : ''} onClick={() => setReviewRating(rating)} aria-label={`${rating} з 5 зірок`} aria-pressed={reviewRating === rating}><Star aria-hidden="true" /></button>)}</div></fieldset><label className="form-field"><span>Текст відгуку</span><textarea value={reviewText} onChange={(event) => setReviewText(event.target.value)} maxLength={800} required rows={4} placeholder="Поділіться враженнями про товар" /></label><div className="review-form-bottom"><button className="button-primary" type="submit">Додати відгук <ArrowRight aria-hidden="true" /></button><span role="status" aria-live="polite">{reviewMessage || 'Демо: відгук залишиться лише у цій вкладці.'}</span></div></form>
      </section>
      {relatedProducts.length > 0 && <section className="related-section"><div className="section-heading"><div><span className="eyebrow">Може стати у пригоді</span><h2>Ще трохи турботи.</h2></div><Link href="/catalog" className="text-link">До каталогу <ArrowRight aria-hidden="true" /></Link></div><div className="product-grid related-grid">{relatedProducts.map((item) => <ProductCard key={item.id} product={item} />)}</div></section>}
      {galleryOpen && <div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label="Галерея фотографій товару" onClick={() => setGalleryOpen(false)} onKeyDown={(event) => { if (event.key === 'Escape') setGalleryOpen(false); if (event.key === 'ArrowRight') moveGallery(1); if (event.key === 'ArrowLeft') moveGallery(-1) }}><button type="button" className="gallery-close" aria-label="Закрити галерею" onClick={() => setGalleryOpen(false)}><X aria-hidden="true" /></button><button type="button" className="gallery-prev" aria-label="Попереднє фото" onClick={(event) => { event.stopPropagation(); moveGallery(-1) }}><ChevronLeft aria-hidden="true" /></button><div className={`gallery-image detail-image-zoom-${activeImage}`} onClick={(event) => event.stopPropagation()}><Image src={gallery[activeImage]} alt={product.imageAlt} fill sizes="90vw" /></div><button type="button" className="gallery-next" aria-label="Наступне фото" onClick={(event) => { event.stopPropagation(); moveGallery(1) }}><ChevronRight aria-hidden="true" /></button><span className="gallery-count">Фото {activeImage + 1} з {gallery.length}</span></div>}
    </main>
  )
}
