import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

const pages = {
  about: { title: 'Про магазин Spicy', intro: 'Spicy — демонстраційна концепція онлайн-магазину товарів для щоденної турботи.', paragraphs: ['Ми прагнемо зробити пошук товарів для здоров’я, домашньої аптечки та догляду зрозумілим і зручним. Каталог, фільтри та картки створені як frontend-приклад.', 'Усі представлені ціни, оцінки, відгуки, наявність і контактні дані умовні. Перед запуском їх необхідно замінити перевіреною інформацією та під’єднати серверну логіку.'] },
  'delivery-payment': { title: 'Оплата та доставка', intro: 'На макеті можна обрати відділення, поштомат або кур’єрську доставку.', paragraphs: ['Після вибору міста та способу доставки сторінка показує демонстраційну суму. Реальні тарифи, строки, географія доставки й доступні способи оплати мають бути налаштовані серверною командою.', 'Оформлення на цьому сайті не надсилається перевізнику або платіжній системі. Оплата карткою та післяплата показані лише для оцінки користувацького сценарію.'] },
  contacts: { title: 'Контакти', intro: 'Ми на зв’язку — у демонстраційному макеті.', paragraphs: ['Телефон: (XXX) XXX-XX-XX. Telegram та Viber доступні на сторінці товару.', 'Контакти є прикладом інтерфейсу й мають бути замінені на реальні канали зв’язку перед публікацією магазину.'] },
  returns: { title: 'Повернення та обмін', intro: 'Інформаційна сторінка для майбутніх умов повернення.', paragraphs: ['Умови повернення й обміну залежать від типу товару та актуальних вимог законодавства. Перед запуском опублікуйте точні правила магазину, строки й порядок звернення.', 'Ця сторінка є демонстраційною та не замінює офіційну публічну оферту або юридичну консультацію.'] },
} as const

type PageSlug = keyof typeof pages
type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() { return Object.keys(pages).map((slug) => ({ slug })) }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const page = pages[slug as PageSlug]
  return page ? { title: page.title, description: page.intro, alternates: { canonical: `/info/${slug}` } } : { title: 'Сторінку не знайдено' }
}

export default async function InfoPage({ params }: Props) {
  const { slug } = await params
  const page = pages[slug as PageSlug]
  if (!page) notFound()
  return <main className="info-page shell"><div className="breadcrumbs"><Link href="/">Головна</Link><span>/</span><span>{page.title}</span></div><article className="info-content"><span className="eyebrow">Spicy · інформація</span><h1>{page.title}</h1><p className="info-intro">{page.intro}</p>{page.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<Link href="/catalog" className="button-primary">До каталогу</Link></article></main>
}
