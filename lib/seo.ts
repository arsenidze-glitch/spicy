import type { Product } from '@/lib/products'

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://spicy.ua').replace(/\/$/, '')

export function jsonLd(value: Record<string, unknown>) {
  return JSON.stringify(value).replace(/</g, '\\u003c')
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  }
}

export function collectionSchema(name: string, path: string, products: Product[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name,
    url: `${siteUrl}${path}`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: products.map((product, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${siteUrl}/product/${product.slug}`,
        name: product.name,
      })),
    },
  }
}

export function productSchema(product: Product) {
  if (product.isDemo !== false) return null
  const reviews = product.verifiedReviews ?? []
  const offer = {
    '@type': 'Offer',
    priceCurrency: 'UAH',
    price: product.price,
    availability: product.available === false ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock',
    itemCondition: 'https://schema.org/NewCondition',
    url: `${siteUrl}/product/${product.slug}`,
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: [product.image].map((image) => `${siteUrl}${image}`),
    sku: product.id,
    brand: { '@type': 'Brand', name: product.brand },
    offers: offer,
    ...(reviews.length > 0 && {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length,
        reviewCount: reviews.length,
      },
      review: reviews.map((review) => ({
        '@type': 'Review',
        author: { '@type': 'Person', name: review.name },
        datePublished: review.date,
        reviewBody: review.text,
        reviewRating: { '@type': 'Rating', ratingValue: review.rating, bestRating: 5 },
      })),
    }),
  }
}
