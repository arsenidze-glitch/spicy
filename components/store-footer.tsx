import Link from 'next/link'
import { ArrowUpRight, MapPin, Phone } from 'lucide-react'

export function StoreFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-main">
        <div className="footer-brand-block">
          <Link href="/" className="brand brand-footer" aria-label="Spicy — на головну">
            <span className="brand-mark" aria-hidden="true"><span /></span>
            <span className="brand-name">spicy<span>.</span></span>
          </Link>
          <p>Аптека турботи. Допомагаємо знаходити потрібне для здоров’я просто й без зайвого.</p>
          <span className="footer-note">Інформація на сайті має ознайомчий характер.</span>
        </div>
        <div className="footer-column">
          <h2>Покупцям</h2>
          <Link href="/catalog">Каталог товарів</Link>
          <Link href="/checkout">Доставка й оплата</Link>
          <Link href="/checkout">Повернення</Link>
        </div>
        <div className="footer-column">
          <h2>Категорії</h2>
          <Link href="/catalog?category=Вітаміни%20та%20добавки">Вітаміни та добавки</Link>
          <Link href="/catalog?category=Медична%20техніка">Медична техніка</Link>
          <Link href="/catalog?category=Жіноче%20здоров’я">Жіноче здоров’я</Link>
        </div>
        <div className="footer-contact">
          <h2>На зв’язку</h2>
          <a href="tel:+380000000000"><Phone aria-hidden="true" /> 0 800 33 44 55</a>
          <span><MapPin aria-hidden="true" /> Україна, онлайн</span>
          <Link href="/catalog">Запитати про товар <ArrowUpRight aria-hidden="true" /></Link>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>© 2026 Spicy. Концепт редизайну.</span>
        <span>З турботою, без зайвого шуму.</span>
      </div>
    </footer>
  )
}
