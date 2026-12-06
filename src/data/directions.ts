import { BedDouble, Hammer, ShoppingBasket, UtensilsCrossed, Wheat } from 'lucide-react'
import { images } from './images'
import type { Direction } from './types'

/**
 * П'ять напрямків торгового дому. Тексти `description` — з технічного завдання.
 * Асортимент, ціни, послуги та умови роботи НЕ вигадуються: для них є поле `details`
 * (порожнє, доки власник не надасть перевірену інформацію).
 */

export const directions: Direction[] = [
  {
    slug: 'supermarket',
    number: '01',
    name: 'Супермаркет',
    description: 'Продукти харчування та товари щоденного вжитку.',
    lead: 'Супермаркет у складі торгового дому «Фортеця» — продукти харчування та товари щоденного вжитку в одному місці.',
    seoDescription: 'Супермаркет ТД «Фортеця» у Пилиповичах: продукти харчування та товари щоденного вжитку.',
    icon: ShoppingBasket,
    variant: 'split',
    galleryLayout: 'grid',
    cover: images.supermarket[0],
    gallery: [images.supermarket[1], images.supermarket[2]],
    details: [],
  },
  {
    slug: 'building-market',
    number: '02',
    name: 'Будівельно-господарський маркет',
    description: 'Товари для ремонту, будівництва та господарства.',
    lead: 'Будівельно-господарський маркет — товари для ремонту, будівництва та господарства у складі торгового дому «Фортеця».',
    seoDescription: 'Будівельно-господарський маркет ТД «Фортеця» у Пилиповичах: товари для ремонту, будівництва та господарства.',
    icon: Hammer,
    variant: 'blueprint',
    galleryLayout: 'grid',
    cover: images.build[0],
    gallery: [images.build[1], images.build[2]],
    details: [],
  },
  {
    slug: 'restaurant',
    number: '03',
    name: 'Ресторан «Фортеця»',
    description: 'Харчування, відпочинок та проведення свят.',
    lead: 'Ресторан «Фортеця» — харчування, відпочинок та проведення свят.',
    seoDescription: 'Ресторан «Фортеця» у Пилиповичах: харчування, відпочинок та проведення свят.',
    icon: UtensilsCrossed,
    variant: 'restaurant',
    galleryLayout: 'carousel',
    cover: images.restaurant.hall1,
    gallery: [
      images.restaurant.hall1,
      images.restaurant.hall2,
      images.restaurant.hall3,
      images.restaurant.terrace1,
      images.restaurant.terrace2,
      images.restaurant.interior1,
      images.restaurant.interior2,
    ],
    details: [],
  },
  {
    slug: 'hotel',
    number: '04',
    name: 'Готель «Фортеця»',
    description: 'Місце для комфортного тимчасового проживання.',
    lead: 'Готель «Фортеця» — місце для комфортного тимчасового проживання у Пилиповичах.',
    seoDescription: 'Готель «Фортеця» у Пилиповичах: місце для комфортного тимчасового проживання.',
    icon: BedDouble,
    variant: 'immersive',
    galleryLayout: 'carousel',
    cover: images.hotel[0],
    gallery: [images.hotel[1], images.hotel[2]],
    details: [],
  },
  {
    slug: 'bakery',
    number: '05',
    name: 'Пекарня та кондитерський цех',
    description: 'Хлібобулочна та кондитерська продукція.',
    lead: 'Пекарня та кондитерський цех — хлібобулочна та кондитерська продукція торгового дому «Фортеця».',
    seoDescription: 'Пекарня та кондитерський цех ТД «Фортеця» у Пилиповичах: хлібобулочна та кондитерська продукція.',
    icon: Wheat,
    variant: 'warm',
    galleryLayout: 'arches',
    cover: images.bakery[0],
    gallery: [images.bakery[1], images.bakery[2]],
    details: [],
  },
]

export const getDirection = (slug: string | undefined) => directions.find((d) => d.slug === slug)
