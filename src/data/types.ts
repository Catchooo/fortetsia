import type { LucideIcon } from 'lucide-react'

/** Одне зображення на сайті. Змінюючи src та placeholder, ви замінюєте фото на реальне. */
export interface Photo {
  /** Шлях до файлу (відносно public/). */
  src: string
  /** Альтернативний текст — опишіть, що на реальному фото. */
  alt: string
  width: number
  height: number
  /** true — тимчасове зображення; у dev-режимі показується позначка «замінити». */
  placeholder: boolean
  /** Підказка для редактора: що саме має бути на цьому фото. */
  slot: string
}

export type DirectionVariant = 'split' | 'blueprint' | 'restaurant' | 'immersive' | 'warm'
export type GalleryLayout = 'grid' | 'carousel' | 'arches'

export interface Direction {
  slug: string
  number: string
  name: string
  /** Короткий опис для картки (дослівно з технічного завдання). */
  description: string
  /** Трохи ширший вступ для сторінки напрямку (лише перефразування наданої інформації). */
  lead: string
  seoDescription: string
  icon: LucideIcon
  variant: DirectionVariant
  galleryLayout: GalleryLayout
  cover: Photo
  gallery: Photo[]
  /**
   * Додаткові факти про напрямок (асортимент, послуги, умови тощо).
   * ПОРОЖНІЙ, доки власник не надасть перевірену інформацію — тоді блок на сторінці прихований.
   */
  details: string[]
}

export interface NavItem {
  key: 'home' | 'about' | 'directions' | 'gallery' | 'contacts'
  label: string
  to: string
}
