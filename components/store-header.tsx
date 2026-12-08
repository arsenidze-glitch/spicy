'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight, Heart, MapPin, Menu, Phone, Search, ShoppingBag, UserRound, X } from 'lucide-react'
import { useStore } from '@/components/store-provider'

const navigation = [
  { label: 'Вітаміни', href: '/category/вітаміни-та-добавки' },
  { label: 'Медтехніка', href: '/category/медична-техніка' },
  { label: 'Жіноче здоров’я', href: '/category/жіноче-здоров-я' },
  { label: 'Увесь каталог', href: '/catalog' },
  { label: 'Особистий кабінет', href: '/login' },
  { label: 'Оплата та доставка', href: '/info/delivery-payment' },
]

export function StoreHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { count } = useStore()

  return (
    <header className="site-header">
      <div className="utility-bar">
        <div className="shell utility-inner">
          <span className="utility-message"><span className="status-dot" /> Аптека турботи — онлайн</span>
          <div className="utility-links">
            <span><MapPin aria-hidden="true" /> Доставка по Україні</span>
            <a href="tel:+380000000000"><Phone aria-hidden="true" /> 0 800 33 44 55</a>
          </div>
        </div>
      </div>
      <div className="shell header-main">
        <Link href="/" className="brand" aria-label="Spicy — на головну">
          <span className="brand-mark" aria-hidden="true">
            <span className="brand-leaf" />
            <span className="brand-capsule"><span className="brand-plus" /></span>
          </span>
          <span className="brand-name">Spicy</span>
        </Link>
        <form className="header-search" action="/catalog" role="search">
          <label htmlFor="site-search" className="sr-only">Знайти товар</label>
          <Search aria-hidden="true" />
          <input id="site-search" name="q" placeholder="Знайти потрібне для здоров’я" />
          <button type="submit" aria-label="Шукати"><ArrowRight aria-hidden="true" /></button>
        </form>
        <div className="header-actions">
          <Link href="/catalog" className="icon-link" aria-label="Обране"><Heart aria-hidden="true" /></Link>
          <Link href="/login" className="icon-link account-link" aria-label="Особистий кабінет"><UserRound aria-hidden="true" /></Link>
          <Link href="/checkout" className="cart-link" aria-label={`Кошик, ${count} товарів`}>
            <span className="cart-icon-wrap" data-cart-target><ShoppingBag aria-hidden="true" /><span>{count}</span></span>
            <span className="cart-label">Кошик</span>
          </Link>
          <button className="mobile-menu-button" type="button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Закрити меню' : 'Відкрити меню'} aria-expanded={menuOpen}>
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
      <nav className={`main-nav shell${menuOpen ? ' is-open' : ''}`} aria-label="Основна навігація">
        <div className="nav-links">
          {navigation.map((item) => (
            <Link key={item.label} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</Link>
          ))}
        </div>
        <Link href="/checkout" className="nav-checkout" onClick={() => setMenuOpen(false)}>Оформити замовлення <ArrowRight aria-hidden="true" /></Link>
      </nav>
    </header>
  )
}
