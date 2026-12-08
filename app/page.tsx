import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, BadgeCheck, HeartPulse, PackageCheck, ShieldCheck, Sparkles, Stethoscope, Truck } from 'lucide-react'
import { ProductCard } from '@/components/product-card'
import { brands, categories, products, slugify } from '@/lib/products'

const categoryIcons = [Sparkles, Stethoscope, HeartPulse, PackageCheck]
const bestsellers = [...products].sort((a, b) => b.rating - a.rating).slice(0, 4)
const newArrivals = products.filter((product) => product.isNew).slice(0, 4)
const saleProducts = products.filter((product) => product.oldPrice).slice(0, 4)

export default function HomePage() {
  return (
    <main>
      <section className="hero-section shell">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> Нова аптека турботи</span>
          <h1>Добре самопочуття — <em>без зайвого.</em></h1>
          <p>Знаходьте перевірені товари для здоров’я, догляду й дому. Обирайте спокійно — ми вже подбали про решту.</p>
          <div className="hero-actions"><Link href="/catalog" className="button-primary">Перейти до каталогу <ArrowRight aria-hidden="true" /></Link><Link href="/product/omega-3" className="text-link">Обрати омега-3 <ArrowUpRight aria-hidden="true" /></Link></div>
          <div className="hero-proof"><span><BadgeCheck aria-hidden="true" /> Онлайн-замовлення</span><span><Truck aria-hidden="true" /> Нова пошта по всій Україні</span></div>
          <span className="hero-index">ЗДОРОВ’Я ПО-ЛЮДСЬКИ <span>·</span> 2026</span>
        </div>
        <div className="hero-visual"><Image src="/spicy-editorial.png" alt="Товари Spicy для щоденної турботи про здоров’я" fill priority sizes="(max-width: 760px) 100vw, 54vw" /><div className="hero-visual-label"><span className="visual-label-icon"><HeartPulse aria-hidden="true" /></span><span><strong>Турбота — це просто</strong><small>Замовляйте онлайн, отримуйте у відділенні</small></span><ArrowUpRight aria-hidden="true" /></div><div className="hero-sticker"><span>spicy</span><strong>дбаємо<br />щодня</strong></div></div>
      </section>

      <section className="category-section shell" aria-labelledby="category-heading"><div className="section-heading"><div><span className="eyebrow">Знайти своє</span><h2 id="category-heading">Турбота має різні форми.</h2></div><Link href="/catalog" className="text-link">Усі категорії <ArrowRight aria-hidden="true" /></Link></div><div className="category-grid">{categories.map((category, index) => { const Icon = categoryIcons[index % categoryIcons.length]; return <Link href={`/category/${slugify(category)}`} className="category-tile" key={category}><span className="category-icon"><Icon aria-hidden="true" /></span><span className="category-mark">{String(index + 1).padStart(2, '0')}</span><span className="category-tile-copy"><strong>{category}</strong><small>{products.filter((product) => product.category === category).length} товарів для вашого вибору</small></span><ArrowUpRight className="category-arrow" aria-hidden="true" /></Link> })}</div></section>

      <section className="featured-section"><div className="shell"><div className="section-heading featured-heading"><div><span className="eyebrow">Перевірені фаворити</span><h2>Хіти продажу.</h2></div><Link href="/catalog" className="text-link">Дивитися каталог <ArrowRight aria-hidden="true" /></Link></div><div className="product-grid home-product-grid">{bestsellers.map((product) => <ProductCard key={product.id} product={product} />)}</div></div></section>

      <section className="home-product-section shell"><div className="section-heading"><div><span className="eyebrow">Щойно додали</span><h2>Новинки магазину.</h2></div><Link href="/catalog" className="text-link">Усі товари <ArrowRight aria-hidden="true" /></Link></div><div className="product-grid home-product-grid">{newArrivals.map((product) => <ProductCard key={product.id} product={product} />)}</div></section>

      <section className="sale-section"><div className="shell"><div className="section-heading"><div><span className="eyebrow">Зараз вигідніше</span><h2>Акційні товари.</h2></div><Link href="/catalog" className="text-link">Усі пропозиції <ArrowRight aria-hidden="true" /></Link></div><div className="product-grid home-product-grid">{saleProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div></div></section>

      <section className="brands-section shell"><div className="section-heading"><div><span className="eyebrow">Знайомі назви</span><h2>Популярні бренди.</h2></div><span className="brands-note">Перейдіть до добірки бренду</span></div><div className="brand-links">{brands.map((brand) => <Link href={`/brands/${slugify(brand)}`} key={brand}>{brand}<ArrowUpRight aria-hidden="true" /></Link>)}</div></section>

      <section className="promise-section shell"><div className="promise-art"><div className="promise-circle"><ShieldCheck aria-hidden="true" /></div><span className="promise-stamp">spicy<br />care</span><div className="promise-arc" /></div><div className="promise-copy"><span className="eyebrow">Менше пошуків. Більше спокою.</span><h2>Аптека, де все <em>по-людськи.</em></h2><p>Не губіться серед сотень схожих позицій. Ми зібрали базові речі для турботи про здоров’я та пояснили кожну простою мовою.</p><div className="promise-list"><span><PackageCheck aria-hidden="true" /> Зручний вибір</span><span><ShieldCheck aria-hidden="true" /> Продуманий асортимент</span><span><Truck aria-hidden="true" /> Доставка Новою поштою</span></div><Link href="/catalog" className="button-primary">Знайти потрібне <ArrowRight aria-hidden="true" /></Link></div></section>

      <section className="about-store-section shell"><span className="eyebrow">Про магазин</span><h2>Spicy — турбота, яку легко обрати.</h2><div className="about-store-copy"><p>Ми створюємо простий онлайн-простір для щоденного здоров’я: тут зібрані вітаміни, товари для домашньої аптечки, медична техніка та речі для догляду. Кожна категорія допомагає швидше знайти потрібний формат.</p><p>Замовлення оформлюються онлайн, а доставку можна отримати у відділенні або поштоматі Нової пошти по всій Україні. Цей макет демонстраційний: ціни, наявність, оцінки та контакти наведені лише для оцінки frontend і перед запуском мають бути замінені на перевірені дані.</p></div><Link href="/info/about" className="text-link">Дізнатися більше <ArrowRight aria-hidden="true" /></Link></section>

      <section className="newsletter-section shell"><div className="newsletter-inner"><div><span className="eyebrow">Spicy поруч</span><h2>Корисне — у правильний момент.</h2><p>Залиште пошту, щоб побачити демонстрацію підписки на добірки для турботи про себе.</p></div><form className="newsletter-form" action="/catalog"><label htmlFor="newsletter-email" className="sr-only">Електронна пошта</label><input id="newsletter-email" type="email" placeholder="ваша пошта" /><button type="submit" aria-label="Перейти до каталогу"><ArrowRight aria-hidden="true" /></button></form></div><span className="newsletter-disclaimer">Демо-форма · повідомлення не надсилаються</span></section>
    </main>
  )
}
