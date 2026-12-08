import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CatalogView } from '@/components/catalog-view'
import { brands, getBrandBySlug, products, slugify } from '@/lib/products'
import { breadcrumbSchema, collectionSchema, jsonLd, siteUrl } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() { return brands.map((brand) => ({ slug: slugify(brand) })) }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const brand = getBrandBySlug(slug)
  if (!brand) return { title: 'Бренд не знайдено' }
  const path = `/brands/${slug}`
  return { title: `${brand} — товари бренду в Spicy`, description: `Каталог демонстраційних товарів бренду ${brand} у магазині Spicy.`, alternates: { canonical: path }, openGraph: { type: 'website', title: `${brand} — Spicy`, description: `Товари бренду ${brand} у каталозі Spicy.`, url: path, images: ['/spicy-editorial.png'] }, twitter: { card: 'summary_large_image', title: `${brand} — Spicy`, description: `Товари бренду ${brand}.`, images: ['/spicy-editorial.png'] } }
}

export default async function BrandPage({ params }: Props) {
  const { slug } = await params
  const brand = getBrandBySlug(slug)
  if (!brand) notFound()
  const brandProducts = products.filter((product) => product.brand === brand)
  const path = `/brands/${slug}`
  const breadcrumb = breadcrumbSchema([{ name: 'Головна', path: '/' }, { name: 'Бренди', path: '/catalog' }, { name: brand, path }])
  const collection = collectionSchema(`Товари ${brand}`, path, brandProducts)
  const webpage = { '@context': 'https://schema.org', '@type': 'WebPage', name: `${brand} — Spicy`, url: `${siteUrl}${path}`, description: `Добірка бренду ${brand}.` }
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumb) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(collection) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(webpage) }} /><CatalogView products={brandProducts} initialQuery="" initialCategory="Усі товари" title={`Бренд ${brand}`} description={`Усі товари бренду ${brand} в одному місці.`} /></>
}
