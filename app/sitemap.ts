import type { MetadataRoute } from 'next'
import { brands, categories, products, slugify } from '@/lib/products'
import { siteUrl } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ['/', '/catalog', '/info/about', '/info/delivery-payment', '/info/contacts', '/info/returns']
  const productPaths = products.map((product) => `/product/${product.slug}`)
  const categoryPaths = categories.map((category) => `/category/${slugify(category)}`)
  const brandPaths = brands.map((brand) => `/brands/${slugify(brand)}`)
  return [...staticPaths, ...categoryPaths, ...brandPaths, ...productPaths].map((path) => ({ url: `${siteUrl}${path}`, changeFrequency: path === '/' ? 'weekly' : 'monthly', priority: path === '/' ? 1 : path === '/catalog' ? 0.9 : 0.7 }))
}
