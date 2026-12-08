import type { Metadata } from 'next'
import { CatalogView } from '@/components/catalog-view'
import { products } from '@/lib/products'
import { breadcrumbSchema, collectionSchema, jsonLd, siteUrl } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Каталог товарів для здоров’я та догляду',
  description: 'Знайдіть вітаміни, товари для домашньої аптечки, медичну техніку та засоби догляду в каталозі Spicy.',
  alternates: { canonical: '/catalog' },
  openGraph: { type: 'website', title: 'Каталог товарів — Spicy', description: 'Вітаміни, медична техніка та товари для щоденної турботи.', url: '/catalog', images: ['/spicy-editorial.png'] },
  twitter: { card: 'summary_large_image', title: 'Каталог товарів — Spicy', description: 'Вітаміни, медична техніка та товари для щоденної турботи.', images: ['/spicy-editorial.png'] },
}

export default async function CatalogPage({ searchParams }: { searchParams: Promise<{ q?: string; category?: string }> }) {
  const params = await searchParams
  const breadcrumb = breadcrumbSchema([{ name: 'Головна', path: '/' }, { name: 'Каталог', path: '/catalog' }])
  const collection = collectionSchema('Каталог товарів Spicy', '/catalog', products)
  const webpage = { '@context': 'https://schema.org', '@type': 'WebPage', name: 'Каталог товарів Spicy', url: `${siteUrl}/catalog`, description: 'Каталог товарів для здоров’я та догляду.' }
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumb) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(collection) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(webpage) }} /><CatalogView products={products} initialQuery={params.q ?? ''} initialCategory={params.category ?? 'Усі товари'} /></>
}
