const DUMMY_JSON_CATEGORIES_URL = 'https://dummyjson.com/products/categories'
const DUMMY_JSON_PRODUCTS_URL =
  'https://dummyjson.com/products?limit=0&select=category,thumbnail,description'

const CATEGORY_META = {
  beauty: {
    title: 'Краса',
    description: 'Декоративна косметика та засоби для щоденного макіяжу.',
  },
  fragrances: {
    title: 'Парфумерія',
    description: 'Аромати та парфуми для будь-якої події та настрою.',
  },
  furniture: {
    title: 'Меблі',
    description: 'Комфортні меблі для вітальні, спальні та робочого простору.',
  },
  groceries: {
    title: 'Продукти',
    description: 'Свіжі продукти харчування та базові товари для кухні.',
  },
  'home-decoration': {
    title: 'Декор для дому',
    description: 'Стильні акценти та предмети інтер’єру для затишної оселі.',
  },
  'kitchen-accessories': {
    title: 'Аксесуари для кухні',
    description: 'Практичний посуд та інструменти для приготування страв.',
  },
  laptops: {
    title: 'Ноутбуки',
    description: 'Потужні ноутбуки для роботи, навчання та розваг.',
  },
  'mens-shirts': {
    title: 'Чоловічі сорочки',
    description: 'Класичні та повсякденні сорочки на кожен сезон.',
  },
  'mens-shoes': {
    title: 'Чоловіче взуття',
    description: 'Зручні кросівки, туфлі та повсякденне чоловіче взуття.',
  },
  'mens-watches': {
    title: 'Чоловічі годинники',
    description: 'Наручні годинники у класичному та спортивному стилі.',
  },
  'mobile-accessories': {
    title: 'Мобільні аксесуари',
    description: 'Навушники, зарядні пристрої, кабелі та підставки для гаджетів.',
  },
  motorcycle: {
    title: 'Мотоцикли',
    description: 'Сучасні моделі мотоциклів для міста та подорожей.',
  },
  'skin-care': {
    title: 'Догляд за шкірою',
    description: 'Креми, лосьйони та засоби для делікатного догляду.',
  },
  smartphones: {
    title: 'Смартфони',
    description: 'Актуальні смартфони з якісними камерами та швидкою роботою.',
  },
  'sports-accessories': {
    title: 'Спортивні товари',
    description: 'Спорядження та аксесуари для тренувань і активного відпочинку.',
  },
  sunglasses: {
    title: 'Сонцезахисні окуляри',
    description: 'Стильні окуляри з захистом від сонця для будь-якого образу.',
  },
  tablets: {
    title: 'Планшети',
    description: 'Компактні планшети для читання, малювання та роботи в дорозі.',
  },
  tops: {
    title: 'Топи та блузи',
    description: 'Легкі повсякденні топи й блузи для комфортного гардероба.',
  },
  vehicle: {
    title: 'Автомобілі',
    description: 'Сучасні легкові автомобілі різних класів і комплектацій.',
  },
  'womens-bags': {
    title: 'Жіночі сумки',
    description: 'Елегантні сумки, клатчі та рюкзаки на кожен день.',
  },
  'womens-dresses': {
    title: 'Жіночі сукні',
    description: 'Повсякденні та вечірні сукні різних фасонів.',
  },
  'womens-jewellery': {
    title: 'Жіночі прикраси',
    description: 'Сережки, кулони та браслети для завершення образу.',
  },
  'womens-shoes': {
    title: 'Жіноче взуття',
    description: 'Стильне та зручне взуття для прогулянок і свят.',
  },
  'womens-watches': {
    title: 'Жіночі годинники',
    description: 'Витончені наручні годинники для класичного й сучасного стилю.',
  },
}

export async function fetchCategories({ signal } = {}) {
  const [categoriesResponse, productsResponse] = await Promise.all([
    fetch(DUMMY_JSON_CATEGORIES_URL, { signal }),
    fetch(DUMMY_JSON_PRODUCTS_URL, { signal }),
  ])

  if (!categoriesResponse.ok || !productsResponse.ok) {
    const status = !categoriesResponse.ok
      ? categoriesResponse.status
      : productsResponse.status
    throw new Error(`Помилка завантаження даних (HTTP ${status})`)
  }

  const [rawCategories, productsData] = await Promise.all([
    categoriesResponse.json(),
    productsResponse.json(),
  ])

  const firstProductByCategory = new Map()
  for (const product of productsData.products ?? []) {
    if (!firstProductByCategory.has(product.category)) {
      firstProductByCategory.set(product.category, product)
    }
  }

  return rawCategories.map((category) => {
    const slug = category.slug
    const firstProduct = firstProductByCategory.get(slug)
    const meta = CATEGORY_META[slug]

    return {
      id: slug,
      slug,
      title: meta?.title ?? category.name,
      description:
        meta?.description ??
        firstProduct?.description ??
        `Добірка товарів у категорії «${category.name}».`,
      image: firstProduct?.thumbnail ?? '',
    }
  })
}
