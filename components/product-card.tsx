'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { ArrowUpRight, Heart, ShoppingBag, Star } from 'lucide-react'
import { formatPrice, type Product } from '@/lib/products'
import { useStore } from '@/components/store-provider'

export function ProductCard({ product }: { product: Product }) {
  const [saved, setSaved] = useState(false)
  const { addToCart } = useStore()

  return (
    <article className="product-card">
      <div className="product-card-visual">
        <Link href={`/product/${product.slug}`} className="product-image-link" aria-label={`Переглянути ${product.name}`}>
          <Image src={product.image} alt={product.imageAlt} fill sizes="(max-width: 640px) 82vw, (max-width: 1024px) 40vw, 25vw" />
        </Link>
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <button className={`favorite-button${saved ? ' is-saved' : ''}`} type="button" onClick={() => setSaved((value) => !value)} aria-label={saved ? 'Прибрати з обраного' : 'Додати до обраного'} aria-pressed={saved}>
          <Heart aria-hidden="true" />
        </button>
        <Link href={`/product/${product.slug}`} className="product-open" aria-label={`Детальніше: ${product.name}`}><ArrowUpRight aria-hidden="true" /></Link>
      </div>
      <div className="product-card-copy">
        <div className="product-card-meta"><span>{product.category}</span><span><Star aria-hidden="true" /> {product.rating.toFixed(1)}</span></div>
        <Link href={`/product/${product.slug}`} className="product-title-link"><h3>{product.name}</h3></Link>
        <div className="product-card-bottom">
          <div className="product-prices">
            <span className="product-price">{formatPrice(product.price)}</span>
            {product.oldPrice && <span className="product-old-price">{formatPrice(product.oldPrice)}</span>}
          </div>
          <button className="add-to-cart-icon" type="button" onClick={(event) => addToCart(product.id, undefined, 1, event.currentTarget)} aria-label={`Додати ${product.name} у кошик`}><ShoppingBag aria-hidden="true" /></button>
        </div>
      </div>
    </article>
  )
}
