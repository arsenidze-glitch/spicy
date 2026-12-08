'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { ArrowRight, ListFilter, Search, SlidersHorizontal } from 'lucide-react'
import { ProductCard } from '@/components/product-card'
import { categories, type Product } from '@/lib/products'

export function CatalogView({ products, initialQuery, initialCategory }: { products: Product[]; initialQuery: string; initialCategory: string }) {
  const [query, setQuery] = useState(initialQuery)
  const [category, setCategory] = useState(initialCategory)
  const [priceLimit, setPriceLimit] = useState('any')
  const [minRating, setMinRating] = useState(0)
  const [availableOnly, setAvailableOnly] = useState(false)
  const [sort, setSort] = useState('popular')
  const [filtersOpen, setFiltersOpen] = useState(false)

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('uk')
    const limit = priceLimit === 'any' ? Number.POSITIVE_INFINITY : Number(priceLimit)
    const result = products.filter((product) => {
      const matchesQuery = !normalizedQuery || `${product.name} ${product.brand} ${product.category}`.toLocaleLowerCase('uk').includes(normalizedQuery)
      const matchesCategory = category === 'Усі товари' || product.category === category
      const matchesPrice = product.price <= limit
      const matchesRating = product.rating >= minRating
      const matchesAvailability = !availableOnly || product.price > 0
      return matchesQuery && matchesCategory && matchesPrice && matchesRating && matchesAvailability
    })
    if (sort === 'price-asc') result.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') result.sort((a, b) => b.price - a.price)
    if (sort === 'rating') result.sort((a, b) => b.rating - a.rating)
    return result
  }, [products, query, category, priceLimit, minRating, availableOnly, sort])

  function resetFilters() {
    setQuery('')
    setCategory('Усі товари')
    setPriceLimit('any')
    setMinRating(0)
    setAvailableOnly(false)
    setSort('popular')
  }

  return (
    <main className="catalog-page shell">
      <div className="breadcrumbs"><Link href="/">Головна</Link><span>/</span><span>Каталог</span></div>
      <div className="catalog-intro">
        <div><span className="eyebrow">Обирайте спокійно</span><h1>Каталог товарів</h1><p>Тільки потрібне для здоров’я, догляду та щоденного комфорту.</p></div>
        <div className="catalog-intro-mark"><span>SPICY / STORE</span><strong>Знайдіть<br />своє.</strong></div>
      </div>
      <div className="catalog-toolbar">
        <div className="catalog-result-count"><strong>{filteredProducts.length}</strong> товарів <span>у каталозі</span></div>
        <div className="catalog-toolbar-controls">
          <button className={`filter-toggle${filtersOpen ? ' is-active' : ''}`} type="button" onClick={() => setFiltersOpen((open) => !open)} aria-expanded={filtersOpen}><SlidersHorizontal aria-hidden="true" /> Фільтри <ListFilter aria-hidden="true" /></button>
          <label className="sort-control"><span>Сортувати:</span><select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Сортувати товари"><option value="popular">Популярні</option><option value="price-asc">Спочатку дешевші</option><option value="price-desc">Спочатку дорожчі</option><option value="rating">За рейтингом</option></select></label>
        </div>
      </div>
      <div className="catalog-layout">
        <aside className={`catalog-filters${filtersOpen ? ' filters-open' : ''}`} aria-label="Фільтри товарів">
          <div className="filter-heading"><strong>Фільтри</strong><button type="button" onClick={resetFilters}>Скинути</button></div>
          <label className="catalog-search"><Search aria-hidden="true" /><span className="sr-only">Пошук у каталозі</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Назва або бренд" /></label>
          <fieldset className="filter-group"><legend>Категорії</legend><button type="button" className={`category-filter${category === 'Усі товари' ? ' selected' : ''}`} onClick={() => setCategory('Усі товари')}>Усі товари <span>{products.length}</span></button>{categories.map((item) => <button type="button" key={item} className={`category-filter${category === item ? ' selected' : ''}`} onClick={() => setCategory(item)}>{item}<span>{products.filter((product) => product.category === item).length}</span></button>)}</fieldset>
          <fieldset className="filter-group"><legend>Ціна</legend><label className="select-filter"><span>До</span><select value={priceLimit} onChange={(event) => setPriceLimit(event.target.value)} aria-label="Максимальна ціна"><option value="any">Будь-якої ціни</option><option value="500">500 ₴</option><option value="1000">1 000 ₴</option><option value="2000">2 000 ₴</option></select></label></fieldset>
          <fieldset className="filter-group"><legend>Рейтинг</legend>{[4.5, 4, 3.5].map((rating) => <label className="check-filter" key={rating}><input type="radio" name="rating" checked={minRating === rating} onChange={() => setMinRating(rating)} /><span>{rating}+ зірок</span></label>)}<label className="check-filter"><input type="radio" name="rating" checked={minRating === 0} onChange={() => setMinRating(0)} /><span>Будь-який рейтинг</span></label></fieldset>
          <label className="availability-filter"><input type="checkbox" checked={availableOnly} onChange={(event) => setAvailableOnly(event.target.checked)} /><span>Є в наявності</span></label>
        </aside>
        <div className="catalog-results">
          {filteredProducts.length > 0 ? <div className="product-grid catalog-product-grid">{filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="catalog-empty"><span className="empty-mark">0</span><h2>Нічого не знайшлося.</h2><p>Спробуйте змінити запит або скинути фільтри.</p><button className="button-primary" type="button" onClick={resetFilters}>Скинути фільтри <ArrowRight aria-hidden="true" /></button></div>}
          <p className="catalog-demo-note">Каталог демонстраційний. Наявність і ціни наведено для прикладу.</p>
        </div>
      </div>
    </main>
  )
}
