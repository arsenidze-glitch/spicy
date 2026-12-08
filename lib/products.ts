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
  isDemo?: boolean
  isNew?: boolean
  available?: boolean
  gallery?: string[]
  verifiedReviews?: { name: string; date: string; text: string; rating: number }[]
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
    isDemo: true,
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
    isDemo: true,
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
    isDemo: true,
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
    isDemo: true,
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
    isDemo: true,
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
    isDemo: true,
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
  {
    id: 'magnesium-glycinate',
    slug: 'magnesium-glycinate',
    name: 'Magnesium Balance, магній у капсулах',
    category: 'Вітаміни та добавки',
    brand: 'Daily Lab',
    price: 648,
    rating: 4.8,
    reviews: 19,
    image: '/product-climafit.png',
    imageAlt: 'Паковання капсул Magnesium Balance',
    badge: 'Новинка',
    isDemo: true,
    isNew: true,
    available: true,
    description: 'Демонстраційний комплекс магнію для щоденного раціону. Лаконічний склад і зручний формат капсул для домашнього використання.',
    details: [{ label: 'Форма', value: 'Капсули' }, { label: 'Кількість', value: '60 капсул' }, { label: 'Виробник', value: 'Daily Lab' }, { label: 'Країна', value: 'Україна' }],
    variants: [{ label: '60 капсул', price: 648 }, { label: '120 капсул', price: 1090 }],
  },
  {
    id: 'vitamin-d3',
    slug: 'vitamin-d3',
    name: 'Vita+ Vitamin D3, 2000 IU',
    category: 'Вітаміни та добавки',
    brand: 'Vita+',
    price: 379,
    rating: 4.7,
    reviews: 24,
    image: '/product-omega.png',
    imageAlt: 'Баночка вітаміну D3',
    badge: 'Хіт продажу',
    isDemo: true,
    available: true,
    description: 'Демонстраційна добавка у м’яких капсулах. Перед використанням ознайомтеся з інформацією виробника та проконсультуйтеся з фахівцем.',
    details: [{ label: 'Форма', value: 'М’які капсули' }, { label: 'Вміст', value: '2000 IU' }, { label: 'Кількість', value: '60 капсул' }, { label: 'Бренд', value: 'Vita+' }],
    variants: [{ label: '60 капсул', price: 379 }, { label: '120 капсул', price: 649 }],
  },
  {
    id: 'zinc-citrus',
    slug: 'zinc-citrus',
    name: 'ABC healthy food — цинк, цитрусові льодяники',
    category: 'Вітаміни та добавки',
    brand: 'ABC healthy food',
    price: 289,
    rating: 4.6,
    reviews: 17,
    image: '/product-vitamin-c.png',
    imageAlt: 'Упаковка цитрусових льодяників із цинком',
    isDemo: true,
    isNew: true,
    available: true,
    description: 'Льодяники з цитрусовим смаком у компактному пакованні. Демонстраційна позиція для ознайомлення з каталогом.',
    details: [{ label: 'Форма', value: 'Льодяники' }, { label: 'Смак', value: 'Цитрусовий' }, { label: 'Вага', value: '17 г' }, { label: 'Бренд', value: 'ABC healthy food' }],
    variants: [{ label: '1 упаковка · 17 г', price: 289 }, { label: '3 упаковки · 51 г', price: 759 }],
  },
  {
    id: 'digital-thermometer',
    slug: 'digital-thermometer',
    name: 'Термометр цифровий із гнучким наконечником',
    category: 'Медична техніка',
    brand: 'MedCare',
    price: 249,
    rating: 4.8,
    reviews: 31,
    image: '/product-thermometer.png',
    imageAlt: 'Цифровий термометр для домашнього використання',
    badge: 'Популярне',
    isDemo: true,
    available: true,
    description: 'Цифровий термометр для домашньої аптечки з легко читаним дисплеєм і гнучким наконечником.',
    details: [{ label: 'Тип', value: 'Цифровий' }, { label: 'Наконечник', value: 'Гнучкий' }, { label: 'Живлення', value: 'Батарейка' }, { label: 'Комплектація', value: 'Термометр, футляр' }],
    variants: [{ label: 'Базова комплектація', price: 249 }, { label: 'Комплект · 2 шт.', price: 449 }],
  },
  {
    id: 'nebulizer-home',
    slug: 'nebulizer-home',
    name: 'Компресорний небулайзер для всієї родини',
    category: 'Медична техніка',
    brand: 'Healthium',
    price: 1599,
    rating: 4.9,
    reviews: 12,
    image: '/product-thermometer.png',
    imageAlt: 'Домашній медичний прилад у комплекті',
    isDemo: true,
    isNew: true,
    available: true,
    description: 'Домашній компресорний прилад із масками для дорослих і дітей. Комплектацію та інструкцію перевіряйте перед використанням.',
    details: [{ label: 'Тип', value: 'Компресорний' }, { label: 'Для кого', value: 'Дорослі та діти' }, { label: 'Комплектація', value: 'Прилад, 2 маски, трубка' }, { label: 'Гарантія', value: '24 місяці' }],
    variants: [{ label: 'Стандартний комплект', price: 1599 }, { label: 'Комплект із сумкою', price: 1799 }],
  },
  {
    id: 'care-kit',
    slug: 'care-kit',
    name: 'Набір першої допомоги для домашньої аптечки',
    category: 'Дім та комфорт',
    brand: 'MedCare',
    price: 519,
    rating: 4.5,
    reviews: 11,
    image: '/product-climafit.png',
    imageAlt: 'Компактне паковання домашнього набору турботи',
    badge: 'Вигідно',
    isDemo: true,
    available: true,
    description: 'Практичний демонстраційний набір базових засобів для дому та поїздок. Склад позицій наведений як приклад.',
    details: [{ label: 'Тип', value: 'Домашній набір' }, { label: 'Формат', value: 'Компактне паковання' }, { label: 'Кількість позицій', value: '8' }, { label: 'Бренд', value: 'MedCare' }],
    variants: [{ label: 'Базовий набір', price: 519 }, { label: 'Розширений набір', price: 789 }],
  },
  {
    id: 'skin-calm',
    slug: 'skin-calm',
    name: 'Skin Calm, крем для щоденного догляду',
    category: 'Догляд за собою',
    brand: 'Daily Lab',
    price: 429,
    rating: 4.7,
    reviews: 14,
    image: '/product-vitamin-c.png',
    imageAlt: 'Паковання засобу для щоденного догляду',
    isDemo: true,
    isNew: true,
    available: true,
    description: 'Легкий крем для щоденного догляду за шкірою. Демонстраційний опис; склад та спосіб використання перевіряйте на пакованні.',
    details: [{ label: 'Тип засобу', value: 'Крем' }, { label: 'Об’єм', value: '50 мл' }, { label: 'Тип шкіри', value: 'Усі типи' }, { label: 'Виробник', value: 'Daily Lab' }],
    variants: [{ label: '50 мл', price: 429 }, { label: 'Набір · 2 × 50 мл', price: 749 }],
  },
  {
    id: 'women-balance',
    slug: 'women-balance',
    name: '911 Women Balance, комплекс для жіночого здоров’я',
    category: 'Жіноче здоров’я',
    brand: '911',
    price: 459,
    rating: 4.8,
    reviews: 22,
    image: '/product-climafit.png',
    imageAlt: 'Паковання комплексу для жіночого здоров’я',
    badge: 'Бестселер',
    isDemo: true,
    available: true,
    description: 'Комплекс у капсулах для доповнення щоденного раціону. Дієтична добавка не є лікарським засобом.',
    details: [{ label: 'Форма', value: 'Капсули' }, { label: 'Кількість', value: '30 капсул' }, { label: 'Рекомендації', value: 'Див. на пакованні' }, { label: 'Бренд', value: '911' }],
    variants: [{ label: '30 капсул', price: 459 }, { label: '60 капсул', price: 829 }],
  },
  {
    id: 'omega-travel',
    slug: 'omega-travel',
    name: '1WIN Omega-3, дорожній формат',
    category: 'Вітаміни та добавки',
    brand: '1WIN',
    price: 469,
    oldPrice: 520,
    rating: 4.8,
    reviews: 18,
    image: '/product-omega.png',
    imageAlt: 'Баночка Омега-3 у компактному пакованні',
    badge: 'Акція',
    isDemo: true,
    available: true,
    description: 'Компактний формат омега-3 для поїздок і щоденного використання. Демонстраційна ціна, не є пропозицією продажу.',
    details: [{ label: 'Форма', value: 'М’які капсули' }, { label: 'Кількість', value: '90 капсул' }, { label: 'Основний компонент', value: 'Омега-3' }, { label: 'Бренд', value: '1WIN' }],
    variants: [{ label: '90 капсул', price: 469 }, { label: '180 капсул', price: 794 }],
  },
  {
    id: 'vitamin-c-family',
    slug: 'vitamin-c-family',
    name: 'ABC healthy food — сімейний набір вітаміну C',
    category: 'Вітаміни та добавки',
    brand: 'ABC healthy food',
    price: 799,
    oldPrice: 940,
    rating: 4.9,
    reviews: 26,
    image: '/product-vitamin-c.png',
    imageAlt: 'Сімейний набір льодяників із вітаміном C',
    badge: 'Акція',
    isDemo: true,
    available: true,
    description: 'Набір із трьох паковань льодяників у різних смаках. Зручний демонстраційний формат для всієї родини.',
    details: [{ label: 'Форма', value: 'Льодяники' }, { label: 'Кількість', value: '3 упаковки' }, { label: 'Смаки', value: 'Лимон, м’ята, полуниця' }, { label: 'Бренд', value: 'ABC healthy food' }],
    variants: [{ label: '3 упаковки', price: 799 }, { label: '6 упаковок', price: 1499 }],
  },
  {
    id: 'pressure-monitor-case',
    slug: 'pressure-monitor-case',
    name: 'Чохол для тонометра та аксесуарів',
    category: 'Медична техніка',
    brand: 'MedCare',
    price: 229,
    rating: 4.4,
    reviews: 9,
    image: '/product-thermometer.png',
    imageAlt: 'Аксесуар для зберігання домашньої медичної техніки',
    isDemo: true,
    available: true,
    description: 'Легкий чохол для зберігання домашнього тонометра та дрібних аксесуарів. Сумісність перевіряйте за розмірами приладу.',
    details: [{ label: 'Матеріал', value: 'Текстиль' }, { label: 'Застібка', value: 'Блискавка' }, { label: 'Призначення', value: 'Для тонометра' }, { label: 'Бренд', value: 'MedCare' }],
    variants: [{ label: 'Стандартний розмір', price: 229 }, { label: 'Збільшений розмір', price: 299 }],
  },
  {
    id: 'daily-multivitamin',
    slug: 'daily-multivitamin',
    name: 'Daily Lab Multi, мультивітамінний комплекс',
    category: 'Вітаміни та добавки',
    brand: 'Daily Lab',
    price: 589,
    rating: 4.6,
    reviews: 15,
    image: '/product-climafit.png',
    imageAlt: 'Паковання мультивітамінного комплексу Daily Lab',
    badge: 'Новинка',
    isDemo: true,
    isNew: true,
    available: true,
    description: 'Демонстраційний мультивітамінний комплекс у капсулах. Не замінює повноцінного харчування; дотримуйтеся рекомендацій виробника.',
    details: [{ label: 'Форма', value: 'Капсули' }, { label: 'Кількість', value: '60 капсул' }, { label: 'Призначення', value: 'Комплексна формула' }, { label: 'Бренд', value: 'Daily Lab' }],
    variants: [{ label: '60 капсул', price: 589 }, { label: '120 капсул', price: 999 }],
  },
  {
    id: 'comfort-hot-water-bottle',
    slug: 'comfort-hot-water-bottle',
    name: 'Грілка багаторазова для домашнього комфорту',
    category: 'Дім та комфорт',
    brand: 'Healthium',
    price: 349,
    rating: 4.5,
    reviews: 8,
    image: '/product-thermometer.png',
    imageAlt: 'Домашній аксесуар для комфорту',
    isDemo: true,
    available: true,
    description: 'Багаторазова грілка для домашнього використання. Дотримуйтеся інструкції виробника та уникайте контакту з пошкодженою оболонкою.',
    details: [{ label: 'Тип', value: 'Багаторазова грілка' }, { label: 'Матеріал', value: 'Термостійкий полімер' }, { label: 'Розмір', value: 'Стандартний' }, { label: 'Бренд', value: 'Healthium' }],
    variants: [{ label: 'Стандартна', price: 349 }, { label: 'Набір · 2 шт.', price: 629 }],
  },
  {
    id: 'vitamin-c-orange',
    slug: 'vitamin-c-orange',
    name: 'ABC healthy food — вітамін C, апельсин',
    category: 'Вітаміни та добавки',
    brand: 'ABC healthy food',
    price: 319,
    rating: 4.7,
    reviews: 20,
    image: '/product-vitamin-c.png',
    imageAlt: 'Паковання апельсинових льодяників із вітаміном C',
    isDemo: true,
    isNew: true,
    available: true,
    description: 'Льодяники з апельсиновим смаком у зручному форматі. Демонстраційна позиція; перевіряйте склад на пакованні.',
    details: [{ label: 'Форма', value: 'Льодяники' }, { label: 'Смак', value: 'Апельсин' }, { label: 'Вага', value: '17 г' }, { label: 'Бренд', value: 'ABC healthy food' }],
    variants: [{ label: '1 упаковка · 17 г', price: 319 }, { label: '3 упаковки · 51 г', price: 839 }],
  },
]

export const categories = [...new Set(products.map((product) => product.category))]
export const brands = [...new Set(products.map((product) => product.brand))]

export function slugify(value: string) {
  return value.toLocaleLowerCase('uk').trim().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '')
}

function normalizeSlugSegment(slug: string) {
  try {
    return slugify(decodeURIComponent(slug))
  } catch {
    return slugify(slug)
  }
}

export function getBrandBySlug(slug: string) {
  const normalizedSlug = normalizeSlugSegment(slug)
  return brands.find((brand) => slugify(brand) === normalizedSlug)
}

export function getCategoryBySlug(slug: string) {
  const normalizedSlug = normalizeSlugSegment(slug)
  return categories.find((category) => slugify(category) === normalizedSlug)
}

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug)
}

export function formatPrice(price: number) {
  return `${String(price).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} ₴`
}
