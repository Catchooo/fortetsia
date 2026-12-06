# ТД «ФОРТЕЦЯ» — вебсайт

React · TypeScript · Vite · Tailwind CSS v4 · Motion · React Router · Lucide

## Запуск

```bash
npm install
npm run dev        # режим розробки (http://localhost:5173)
npm run build      # перевірка типів + production-збірка у dist/
npm run preview    # локальний перегляд збірки
```

Потрібен Node.js 20+.

> **Важливо.** Код написано в середовищі без доступу до npm-реєстру, тому `npm install`,
> `npm run dev` та `npm run build` **ще не запускалися**. Перевірено лише синтаксис усіх файлів,
> існування всіх імпортів та узгодженість даних. Перший запуск у вас може показати дрібні
> помилки типів або версій — вони виправляються за кілька хвилин. Якщо так, надішліть вивід.

## Сторінки

| Адреса | Що |
|---|---|
| `/` | Головна: hero, про нас, 5 напрямків, прев'ю галереї, контакти |
| `/directions/supermarket` | Супермаркет — композиція «split» з великим контурним номером |
| `/directions/building-market` | Будівельно-господарський маркет — «blueprint»: сітка-креслення, зрізані кути |
| `/directions/restaurant` | Ресторан — окрема розширена сторінка (hero, атмосфера, зали, тераса, галерея, контакти) |
| `/directions/hotel` | Готель — «immersive»: повноекранний кадр і скляна панель |
| `/directions/bakery` | Пекарня — «warm»: арочні рамки й обертовий круговий напис |
| `/gallery` | Masonry-галерея з фільтром і повноекранним переглядом |
| `/contacts` | Адреса, телефон, копіювання адреси, маршрут, карта |
| `*` | Сторінка 404 |

## Де що редагувати

Усі тексти, контакти й зображення — у `src/data/`:

- `site.ts` — адреса, телефон, тексти hero/«Про нас», **графік роботи**, **соцмережі**, координати карти
- `directions.ts` — п'ять напрямків (назви, описи, зображення, поле `details`)
- `restaurant.ts` — контент сторінки ресторану
- `images.ts` — **усі фотографії сайту**
- `gallery.ts` — формується автоматично з даних напрямків

## Заміна фотографій

Зараз усі зображення — **тимчасові згенеровані плейсхолдери** (абстрактна графіка), а не фотографії
комплексу. Стокові фото не використовувалися й не видаються за реальні.

1. Покладіть фото у `public/images/real/` (jpg/webp, до ~2000 px по довшій стороні).
2. У `src/data/images.ts` змініть запис: `src: '/images/real/назва.jpg'`, реальні `width`/`height`,
   новий `alt`, `placeholder: false`.
3. У режимі `npm run dev` кожен плейсхолдер має золоту позначку «Замінити фото · …», яка підказує,
   що саме має бути на кадрі. У production-збірці позначок немає.

Перегенерувати плейсхолдери: `npm run placeholders`.

## Що потрібно заповнити (навмисно не вигадувалось)

- **Графік роботи** — `site.workingHours` (поки на сайті нейтральне повідомлення).
- **Соцмережі** — `site.social` (поки блок у футері прихований).
- **Точні координати** — `site.address.coordinates`; зараз карта шукає за назвою села.
- **Опис/асортимент/послуги напрямків** — `details` у `directions.ts` (поки блок прихований).
- **Меню, ціни, атмосфера ресторану** — `restaurant.ts`.
- **Адреса сайту** — `VITE_SITE_URL` у `.env` для коректних Open Graph-посилань.
- **Open Graph-зображення** — `public/og-image.jpg` зараз плейсхолдер; замініть на реальне (1200×630).

## Архітектура

```
src/
  components/
    layout/      Header, Footer, ScrollManager, PageHero, PageLoader
    ui/          Button, Reveal, RevealText, TiltCard, SmartImage, Lightbox, ContactBlock, Seo, CustomCursor …
    sections/    Hero, About, DirectionsSection, GalleryPreview, ContactSection
    direction/   hero-варіанти та спільні блоки сторінок напрямків
  pages/         Home, DirectionPage, RestaurantPage, GalleryPage, ContactsPage, NotFound
  data/          усі тексти, контакти, зображення
  hooks/         useScrolled, useScrollSpy, useActiveNav, useCopy, useMediaQuery, useLockBodyScroll
  lib/           cn, motion (спільна крива та viewport)
  styles/        index.css — дизайн-токени (кольори, шрифти) та класи .glass, .eyebrow …
  assets/        (порожньо — зображення віддаються з public/)
```

## Анімації та доступність

- `MotionConfig reducedMotion="user"` + медіа-запит `prefers-reduced-motion` у CSS: при зменшеному русі
  переміщення/масштаб вимикаються.
- Нахил карток і кастомний курсор — лише на пристроях з мишкою (`hover: hover` + `pointer: fine`),
  курсор — лише від 1024 px.
- Skip-link, семантичні секції, `aria-label`, клавіатурне керування лайтбоксом (←/→/Esc, пастка фокусу).
- Сторінки (крім головної) завантажуються лениво; зображення — `loading="lazy"` з резервуванням місця.

## Хостинг

Це SPA: сервер має віддавати `index.html` для будь-якого шляху. Для Netlify вже є `public/_redirects`;
для інших хостингів налаштуйте fallback на `index.html`. Для кращого SEO розгляньте пререндер сторінок
(метатеги зараз виставляються на клієнті).

Шрифти (Cormorant Garamond, Manrope) підключаються з Google Fonts у `index.html`.
