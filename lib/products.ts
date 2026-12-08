export type ProductVariant = {
  label: string
  price: number
}

export type Product = {
  id: string
  slug: string
  name: string
  category: string
  brand: string
  price: number
  oldPrice?: number
  rating: number
  reviews: number
  image: string
  imageAlt: string
  badge?: string
  description: string
  details: { label: string; value: string }[]
  variants: ProductVariant[]
}

export const products: Product[] = [
  {
    id: 'vitamin-c-lemon',
    slug: 'vitamin-c-lemon',
    name: 'ABC healthy food — льодяники з вітаміном C, лимон і м’ята',
    category: 'Вітаміни та добавки',
    brand: 'ABC healthy food',
    price: 314,
    rating: 4.9,
    reviews: 28,
    image: '/product-vitamin-c.png',
    imageAlt: 'Паковання льодяників з вітаміном C та лимонними цукерками',
    badge: 'Бестселер',
    description: 'Льодяники з цинком і вітаміном C — зручний формат для щоденної турботи про себе. Освіжаючий смак лимона та м’яти.',
    details: [
      { label: 'Форма випуску', value: 'Льодяники' },
      { label: 'Смак', value: 'Лимон і м’ята' },
      { label: 'Кількість', value: '17 г' },
      { label: 'Виробник', value: 'ABC healthy food' },
    ],
    variants: [
      { label: '1 упаковка · 17 г', price: 314 },
      { label: '3 упаковки · 51 г', price: 829 },
    ],
  },
  {
    id: 'climafit',
    slug: 'climafit',
    name: '911 Климафіт, капсули для жіночого здоров’я',
    category: 'Жіноче здоров’я',
    brand: '911',
    price: 386,
    rating: 4.8,
    reviews: 16,
    image: '/product-climafit.png',
    imageAlt: 'Біла упаковка капсул для жіночого здоров’я',
    badge: 'Популярне',
    description: 'Дієтична добавка для підтримки жіночого організму в період перименопаузи. Перед застосуванням ознайомтеся з рекомендаціями виробника.',
    details: [
      { label: 'Форма випуску', value: 'Капсули' },
      { label: 'Маса капсули', value: '0,6 г' },
      { label: 'Кількість', value: '30 капсул' },
      { label: 'Виробник', value: '911' },
    ],
    variants: [
      { label: '30 капсул', price: 386 },
      { label: '60 капсул', price: 699 },
    ],
  },
  {
    id: 'vitamin-c-strawberry',
    slug: 'vitamin-c-strawberry',
    name: 'ABC healthy food — льодяники з вітаміном C, полуниця',
    category: 'Вітаміни та добавки',
    brand: 'ABC healthy food',
    price: 315,
    rating: 4.7,
    reviews: 21,
    image: '/product-vitamin-c.png',
    imageAlt: 'Паковання льодяників з вітаміном C',
    description: 'Льодяники з цинком та вітаміном C у ягідному смаку. Компактний формат, який зручно взяти із собою.',
    details: [
      { label: 'Форма випуску', value: 'Льодяники' },
      { label: 'Смак', value: 'Полуниця' },
      { label: 'Кількість', value: '17 г' },
      { label: 'Виробник', value: 'ABC healthy food' },
    ],
    variants: [
      { label: '1 упаковка · 17 г', price: 315 },
      { label: '3 упаковки · 51 г', price: 834 },
    ],
  },
  {
    id: 'omega-3',
    slug: 'omega-3',
    name: '1WIN Omega-3, риб’ячий жир 1350 мг',
    category: 'Вітаміни та добавки',
    brand: '1WIN',
    price: 794,
    oldPrice: 920,
    rating: 5,
    reviews: 42,
    image: '/product-omega.png',
    imageAlt: 'Біла банка омега-3 та золотисті капсули',
    badge: 'Вигідна ціна',
    description: 'Комплексна харчова добавка Омега-3. Дієтична добавка не є лікарським засобом. Перед застосуванням рекомендуємо проконсультуватися з фахівцем.',
    details: [
      { label: 'Форма випуску', value: 'М’які капсули' },
      { label: 'Маса капсули', value: '1350 мг' },
      { label: 'Кількість', value: '180 капсул' },
      { label: 'Основний компонент', value: 'Омега-3' },
    ],
    variants: [
      { label: '90 капсул', price: 469 },
      { label: '180 капсул', price: 794 },
    ],
  },
  {
    id: 'pressure-monitor',
    slug: 'pressure-monitor',
    name: 'Автоматичний тонометр із манжетою на плече',
    category: 'Медична техніка',
    brand: 'MedCare',
    price: 1890,
    rating: 4.9,
    reviews: 34,
    image: '/product-thermometer.png',
    imageAlt: 'Автоматичний тонометр із манжетою',
    badge: 'Перевірена якість',
    description: 'Автоматичний тонометр для домашнього вимірювання артеріального тиску. Великий дисплей і зручна манжета допомагають швидко зчитати результат.',
    details: [
      { label: 'Тип', value: 'Автоматичний' },
      { label: 'Місце вимірювання', value: 'Плече' },
      { label: 'Розмір манжети', value: '22–42 см' },
      { label: 'Комплектація', value: 'Прилад, манжета, інструкція' },
    ],
    variants: [
      { label: 'Стандартна комплектація', price: 1890 },
      { label: 'Комплект із чохлом', price: 2090 },
    ],
  },
  {
    id: 'daily-capsules',
    slug: 'daily-capsules',
    name: 'Комплекс для щоденної підтримки, 30 капсул',
    category: 'Вітаміни та добавки',
    brand: 'Daily Lab',
    price: 529,
    rating: 4.6,
    reviews: 13,
    image: '/product-climafit.png',
    imageAlt: 'Пляшечка з капсулами на світлому тлі',
    description: 'Збалансований комплекс у зручному форматі капсул. Дієтична добавка не є лікарським засобом.',
    details: [
      { label: 'Форма випуску', value: 'Капсули' },
      { label: 'Кількість', value: '30 капсул' },
      { label: 'Призначення', value: 'Щоденна підтримка' },
      { label: 'Бренд', value: 'Daily Lab' },
    ],
    variants: [
      { label: '30 капсул', price: 529 },
      { label: '60 капсул', price: 949 },
    ],
  },
]

export const categories = [
  'Вітаміни та добавки',
  'Ліки',
  'Медична техніка',
  'Жіноче здоров’я',
  'Догляд',
]

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug)
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat('uk-UA', {
    style: 'currency',
    currency: 'UAH',
    maximumFractionDigits: 0,
  }).format(price)
}
