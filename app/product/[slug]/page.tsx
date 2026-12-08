import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ProductDetail } from '@/components/product-detail'
import { getProductBySlug, products, slugify } from '@/lib/products'
import { breadcrumbSchema, jsonLd, productSchema, siteUrl } from '@/lib/seo'

type ProductPageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }))
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) return { title: 'Товар не знайдено | Spicy', robots: { index: false, follow: false } }
  const path = `/product/${product.slug}`
  return { title: product.name, description: `${product.description.slice(0, 150)}${product.description.length > 150 ? '…' : ''}`, alternates: { canonical: path }, openGraph: { type: 'website', title: `${product.name} — Spicy`, description: product.description, url: path, images: [{ url: product.image, alt: product.imageAlt }] }, twitter: { card: 'summary_large_image', title: `${product.name} — Spicy`, description: product.description, images: [product.image] } }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) notFound()
  const path = `/product/${product.slug}`
  const breadcrumb = breadcrumbSchema([{ name: 'Головна', path: '/' }, { name: 'Каталог', path: '/catalog' }, { name: product.category, path: `/category/${slugify(product.category)}` }, { name: product.name, path }])
  const webpage = { '@context': 'https://schema.org', '@type': 'WebPage', name: product.name, description: product.description, url: `${siteUrl}${path}`, inLanguage: 'uk-UA' }
  const structuredProduct = productSchema(product)
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumb) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(webpage) }} />{structuredProduct && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredProduct) }} />}<ProductDetail product={product} /></>
}
