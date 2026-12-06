import { images } from './images'
import type { Photo } from './types'

/**
 * Контент сторінки ресторану. Меню, ціни та графік НЕ вигадуються.
 * Підписи до фото («Зал · фото 1») — нейтральні; замініть їх, коли з'являться реальні знімки.
 */

export interface Captioned {
  photo: Photo
  caption: string
}

export const restaurant = {
  heroPhoto: images.restaurant.hero,
  tags: ['Харчування', 'Відпочинок', 'Свята'],

  atmosphere: {
    eyebrow: 'Атмосфера',
    title: 'ПРОСТІР ДЛЯ *ВІДПОЧИНКУ* Й ПОДІЙ',
    // TODO (власник): додайте власні слова про інтер'єр і настрій закладу — кожен елемент масиву є окремим абзацом.
    paragraphs: [
      'Ресторан «Фортеця» поєднує харчування, відпочинок та проведення свят в одному місці — у складі торгового дому в Пилиповичах.',
    ],
    photo: images.restaurant.atmosphere,
  },

  halls: {
    eyebrow: 'Зали',
    title: 'ІНТЕР’ЄР *ЗАЛІВ*',
    items: [
      { photo: images.restaurant.hall1, caption: 'Зал · фото 1' },
      { photo: images.restaurant.hall2, caption: 'Зал · фото 2' },
      { photo: images.restaurant.hall3, caption: 'Зал · фото 3' },
    ] satisfies Captioned[],
  },

  terrace: {
    eyebrow: 'Літня тераса',
    title: 'ВІДКРИТИЙ *ПРОСТІР*',
    // TODO (власник): розширте опис, коли будуть реальні фото та підтверджені факти про терасу.
    text: 'Літня тераса — формат відпочинку просто неба при ресторані «Фортеця».',
    photos: [images.restaurant.terrace1, images.restaurant.terrace2],
  },

  interior: {
    eyebrow: 'Галерея',
    title: 'ДЕТАЛІ *ІНТЕР’ЄРУ*',
    photos: [images.restaurant.interior1, images.restaurant.interior2, images.restaurant.hall2, images.restaurant.terrace2],
  },
}

/** Усі фото ресторану — для спільного перегляду у лайтбоксі. */
export const restaurantAllPhotos: Photo[] = [
  images.restaurant.hero,
  images.restaurant.hall1,
  images.restaurant.hall2,
  images.restaurant.hall3,
  images.restaurant.terrace1,
  images.restaurant.terrace2,
  images.restaurant.atmosphere,
  images.restaurant.interior1,
  images.restaurant.interior2,
]
