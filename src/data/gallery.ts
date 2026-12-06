import { directions } from './directions'
import { images } from './images'
import { restaurantAllPhotos } from './restaurant'
import type { Photo } from './types'

export interface GalleryItem {
  photo: Photo
  /** slug напрямку або 'complex' */
  category: string
}

export interface GalleryCategory {
  key: string
  label: string
}

/** Фото, що належать комплексу загалом. */
const complex: Photo[] = [images.hero, images.aboutMain, images.aboutDetail]

const bySlug = (slug: string): Photo[] => {
  if (slug === 'restaurant') return restaurantAllPhotos
  const d = directions.find((x) => x.slug === slug)
  return d ? [d.cover, ...d.gallery] : []
}

export const galleryCategories: GalleryCategory[] = [
  { key: 'all', label: 'Усе' },
  { key: 'complex', label: 'Комплекс' },
  ...directions.map((d) => ({ key: d.slug, label: d.name })),
]

/**
 * Порядок свідомо «перемішаний» (чергуємо категорії), щоб masonry-сітка виглядала живою.
 * Усе, що додається у data/directions.ts, потрапляє сюди автоматично.
 */
function interleave(): GalleryItem[] {
  const lists: GalleryItem[][] = [
    complex.map((photo) => ({ photo, category: 'complex' })),
    ...directions.map((d) => bySlug(d.slug).map((photo) => ({ photo, category: d.slug }))),
  ]
  const out: GalleryItem[] = []
  const seen = new Set<string>()
  const max = Math.max(...lists.map((l) => l.length))
  for (let i = 0; i < max; i++) {
    for (const list of lists) {
      const item = list[i]
      if (item && !seen.has(item.photo.src + item.category)) {
        seen.add(item.photo.src + item.category)
        out.push(item)
      }
    }
  }
  return out
}

export const galleryItems: GalleryItem[] = interleave()
