import { Geist, Geist_Mono } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import { StoreFooter } from '@/components/store-footer'
import { StoreHeader } from '@/components/store-header'
import { StoreProvider } from '@/components/store-provider'
import { jsonLd, siteUrl } from '@/lib/seo'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Spicy — товари для здоров’я та щоденної турботи', template: '%s | Spicy' },
  description: 'Онлайн-каталог Spicy: вітаміни, товари для здоров’я, медична техніка та догляд. Демонстраційний frontend-магазин.',
  applicationName: 'Spicy',
  alternates: { canonical: '/' },
  openGraph: { type: 'website', siteName: 'Spicy', locale: 'uk_UA', title: 'Spicy — товари для здоров’я та щоденної турботи', description: 'Вітаміни, медична техніка та товари для щоденного комфорту.', url: '/', images: [{ url: '/spicy-editorial.png', width: 1200, height: 630, alt: 'Spicy — аптека турботи' }] },
  twitter: { card: 'summary_large_image', title: 'Spicy — аптека турботи', description: 'Товари для здоров’я, догляду та щоденного комфорту.', images: ['/spicy-editorial.png'] },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f5f8f6',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="uk" className="bg-background" data-scroll-behavior="smooth">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({ '@context': 'https://schema.org', '@type': 'Organization', name: 'Spicy', url: siteUrl, logo: `${siteUrl}/icon.svg`, description: 'Демонстраційний frontend-магазин товарів для здоров’я та щоденної турботи.' }) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({ '@context': 'https://schema.org', '@type': 'WebSite', name: 'Spicy', url: siteUrl, inLanguage: 'uk-UA', potentialAction: { '@type': 'SearchAction', target: `${siteUrl}/catalog?q={search_term_string}`, 'query-input': 'required name=search_term_string' } }) }} />
        <StoreProvider>
          <StoreHeader />
          {children}
          <StoreFooter />
        </StoreProvider>
      </body>
    </html>
  )
}
