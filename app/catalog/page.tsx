import type { Metadata } from 'next'
import { CatalogView } from '@/components/catalog-view'
import { products } from '@/lib/products'

export const metadata: Metadata = {
  title: 'Каталог товарів | Spicy',
  description: 'Знайдіть товари для здоров’я, догляду та дому в каталозі Spicy.',
}

export default async function CatalogPage({ searchParams }: { searchParams: Promise<{ q?: string; category?: string }> }) {
  const params = await searchParams
  return <CatalogView products={products} initialQuery={params.q ?? ''} initialCategory={params.category ?? 'Усі товари'} />
}
