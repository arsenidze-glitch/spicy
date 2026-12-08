import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, BadgeCheck, HeartPulse, PackageCheck, Pill, ShieldCheck, Sparkles, Stethoscope, Truck } from 'lucide-react'
import { ProductCard } from '@/components/product-card'
import { products } from '@/lib/products'

const featuredProducts = products.slice(0, 4)

const categoryCards = [
  { title: 'Вітаміни та добавки', short: 'Підтримка на щодень', href: '/catalog?category=Вітаміни%20та%20добавки', icon: Sparkles, mark: '01' },
  { title: 'Медична техніка', short: 'Контроль здоров’я вдома', href: '/catalog?category=Медична%20техніка', icon: Stethoscope, mark: '02' },
  { title: 'Жіноче здоров’я', short: 'Делікатна турбота', href: '/catalog?category=Жіноче%20здоров’я', icon: HeartPulse, mark: '03' },
  { title: 'Ліки та аптечка', short: 'Потрібне поруч', href: '/catalog?category=Ліки', icon: Pill, mark: '04' },
]

export default function HomePage() {
  return (
    <main>
      <section className="hero-section shell">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> Нова аптека турботи</span>
          <h1>Добре самопочуття — <em>без зайвого.</em></h1>
          <p>Знаходьте перевірені товари для здоров’я, догляду й дому. Обирайте спокійно — ми вже подбали про решту.</p>
          <div className="hero-actions">
            <Link href="/catalog" className="button-primary">Перейти до каталогу <ArrowRight aria-hidden="true" /></Link>
            <Link href="/product/omega-3" className="text-link">Обрати омега-3 <ArrowUpRight aria-hidden="true" /></Link>
          </div>
          <div className="hero-proof"><span><BadgeCheck aria-hidden="true" /> Тільки потрібне</span><span><Truck aria-hidden="true" /> Доставка по Україні</span></div>
          <span className="hero-index">ЗДОРОВ’Я ПО-ЛЮДСЬКИ <span>·</span> 2026</span>
        </div>
        <div className="hero-visual">
          <Image src="/spicy-editorial.png" alt="Аптечка, термометр і товари для щоденної турботи про здоров’я" fill priority sizes="(max-width: 760px) 100vw, 54vw" />
          <div className="hero-visual-label"><span className="visual-label-icon"><HeartPulse aria-hidden="true" /></span><span><strong>Турбота — це просто</strong><small>Знайдіть те, що потрібно вам</small></span><ArrowUpRight aria-hidden="true" /></div>
          <div className="hero-sticker"><span>spicy</span><strong>дбаємо<br />щодня</strong></div>
        </div>
      </section>

      <section className="category-section shell" aria-labelledby="category-heading">
        <div className="section-heading">
          <div><span className="eyebrow">Знайти своє</span><h2 id="category-heading">Турбота має різні форми.</h2></div>
          <Link href="/catalog" className="text-link">Усі категорії <ArrowRight aria-hidden="true" /></Link>
        </div>
        <div className="category-grid">
          {categoryCards.map(({ title, short, href, icon: Icon, mark }) => (
            <Link href={href} className="category-tile" key={title}>
              <span className="category-icon"><Icon aria-hidden="true" /></span>
              <span className="category-mark">{mark}</span>
              <span className="category-tile-copy"><strong>{title}</strong><small>{short}</small></span>
              <ArrowUpRight className="category-arrow" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <section className="featured-section">
        <div className="shell">
          <div className="section-heading featured-heading">
            <div><span className="eyebrow">Зібрали для вас</span><h2>Те, що обирають знову.</h2></div>
            <Link href="/catalog" className="text-link">Дивитися все <ArrowRight aria-hidden="true" /></Link>
          </div>
          <div className="product-grid home-product-grid">
            {featuredProducts.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </div>
      </section>

      <section className="promise-section shell">
        <div className="promise-art"><div className="promise-circle"><ShieldCheck aria-hidden="true" /></div><span className="promise-stamp">spicy<br />care</span><div className="promise-arc" /></div>
        <div className="promise-copy">
          <span className="eyebrow">Менше пошуків. Більше спокою.</span>
          <h2>Аптека, де все <em>по-людськи.</em></h2>
          <p>Не губіться серед сотень схожих позицій. Ми зібрали базові речі для турботи про здоров’я та пояснили кожну простою мовою.</p>
          <div className="promise-list"><span><PackageCheck aria-hidden="true" /> Зручний вибір</span><span><ShieldCheck aria-hidden="true" /> Перевірений асортимент</span><span><Truck aria-hidden="true" /> Доставка без метушні</span></div>
          <Link href="/catalog" className="button-primary">Знайти потрібне <ArrowRight aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="newsletter-section shell">
        <div className="newsletter-inner"><div><span className="eyebrow">Spicy поруч</span><h2>Корисне — у правильний момент.</h2><p>Залиште пошту, щоб отримувати добірки для турботи про себе.</p></div><form className="newsletter-form" action="/catalog"><label htmlFor="newsletter-email" className="sr-only">Електронна пошта</label><input id="newsletter-email" type="email" placeholder="ваша пошта" /><button type="submit" aria-label="Підписатися"><ArrowRight aria-hidden="true" /></button></form></div>
        <span className="newsletter-disclaimer">Демонстраційна форма · підписка не надсилається</span>
      </section>
    </main>
  )
}
