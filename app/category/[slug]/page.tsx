import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CatalogView } from '@/components/catalog-view'
import { categories, getCategoryBySlug, products, slugify } from '@/lib/products'
import { breadcrumbSchema, collectionSchema, jsonLd, siteUrl } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() { return categories.map((category) => ({ slug: slugify(category) })) }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const category = getCategoryBySlug(slug)
  if (!category) return { title: 'Категорію не знайдено' }
  const path = `/category/${slug}`
  return { title: `${category} — каталог Spicy`, description: `Оберіть товари категорії «${category}» у магазині Spicy. Умовний каталог для демонстрації frontend.`, alternates: { canonical: path }, openGraph: { type: 'website', title: `${category} — Spicy`, description: `Добірка товарів категорії «${category}».`, url: path, images: ['/spicy-editorial.png'] }, twitter: { card: 'summary_large_image', title: `${category} — Spicy`, description: `Товари категорії «${category}».`, images: ['/spicy-editorial.png'] } }
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params
  const category = getCategoryBySlug(slug)
  if (!category) notFound()
  const categoryProducts = products.filter((product) => product.category === category)
  const path = `/category/${slug}`
  const breadcrumb = breadcrumbSchema([{ name: 'Головна', path: '/' }, { name: 'Каталог', path: '/catalog' }, { name: category, path }])
  const collection = collectionSchema(category, path, categoryProducts)
  const webpage = { '@context': 'https://schema.org', '@type': 'WebPage', name: `${category} — Spicy`, url: `${siteUrl}${path}`, description: `Товари категорії «${category}».` }
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumb) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(collection) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(webpage) }} /><CatalogView products={categoryProducts} initialQuery="" initialCategory={category} title={category} description={`Товари категорії «${category}» — оберіть потрібний варіант у каталозі Spicy.`} /></>
}
