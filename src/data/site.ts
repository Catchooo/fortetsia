import type { NavItem } from './types'

/**
 * Усі контакти та глобальні тексти сайту. Редагуйте ТУТ — компоненти підхоплять зміни.
 * Правило проєкту: сюди потрапляють лише підтверджені факти.
 */

const siteUrl = (import.meta.env.VITE_SITE_URL as string | undefined) ?? ''

export const site = {
  name: 'ФОРТЕЦЯ',
  fullName: 'Торговий дім «Фортеця»',
  shortName: 'ТД «Фортеця»',
  url: siteUrl,
  locale: 'uk_UA',

  hero: {
    eyebrow: 'Торговий дім · Пилиповичі',
    // Слова між зірочками виділяються золотим курсивом.
    title: 'ФОРТЕЦЯ — *БІЛЬШЕ,* НІЖ ПРОСТО ТОРГОВИЙ ДІМ',
    subtitle: 'Місце, де щоденні потреби поєднуються з комфортом, відпочинком та можливостями.',
    primaryCta: 'Відкрити напрямки',
    secondaryCta: 'Як нас знайти',
  },

  about: {
    eyebrow: 'Про нас',
    title: 'ОДНЕ МІСЦЕ — *БАГАТО МОЖЛИВОСТЕЙ*',
    text: 'Торговий дім «Фортеця» у Пилиповичах об’єднує різні напрямки діяльності, створюючи простір для покупок, відпочинку та щоденних потреб.',
  },

  address: {
    full: 'Київська область, Бучанський район, село Пилиповичі',
    // Запит для Google Maps. Щойно буде точна адреса або координати — замініть тут.
    mapQuery: 'Пилиповичі, Бучанський район, Київська область, Україна',
    // Необов'язково: точні координати, напр. { lat: 50.0, lng: 30.0 }. Якщо задані — використовуються замість mapQuery.
    coordinates: null as { lat: number; lng: number } | null,
  },

  phone: {
    display: '+380 67 348 8181',
    href: 'tel:+380673488181',
  },

  /**
   * Графік роботи НЕ вигаданий. Додайте рядки, коли він буде підтверджений:
   *   { label: 'Пн–Нд', value: '00:00–00:00' }
   * Поки масив порожній, на сайті показується нейтральне повідомлення.
   */
  workingHours: [] as { label: string; value: string }[],

  /**
   * Соцмережі — лише підтверджені. Формат: { label: 'Instagram', href: 'https://…' }.
   * Поки порожньо — блок у футері не відображається.
   */
  social: [] as { label: string; href: string }[],
}

export const nav: NavItem[] = [
  { key: 'home', label: 'Головна', to: '/' },
  { key: 'about', label: 'Про нас', to: '/#about' },
  { key: 'directions', label: 'Напрямки', to: '/#directions' },
  { key: 'gallery', label: 'Галерея', to: '/gallery' },
  { key: 'contacts', label: 'Контакти', to: '/contacts' },
]

/** Посилання на Google Maps (вбудована карта та маршрут). */
export function mapEmbedUrl(): string {
  const { coordinates, mapQuery } = site.address
  const q = coordinates ? `${coordinates.lat},${coordinates.lng}` : mapQuery
  return `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=${coordinates ? 16 : 13}&hl=uk&output=embed`
}

export function mapRouteUrl(): string {
  const { coordinates, mapQuery } = site.address
  const dest = coordinates ? `${coordinates.lat},${coordinates.lng}` : mapQuery
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(dest)}`
}

export function absoluteUrl(path: string): string {
  return `${site.url}${path}`
}
