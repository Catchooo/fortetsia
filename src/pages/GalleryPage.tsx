import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Maximize2 } from 'lucide-react'
import { PageHero } from '../components/layout/PageHero'
import { Lightbox } from '../components/ui/Lightbox'
import { SmartImage } from '../components/ui/SmartImage'
import { Seo } from '../components/ui/Seo'
import { galleryCategories, galleryItems } from '../data/gallery'
import { EASE } from '../lib/motion'
import { cn } from '../lib/cn'

/** Editorial / masonry-галерея з фільтром, hover-збільшенням і повноекранним переглядом. */
export default function GalleryPage() {
  const [category, setCategory] = useState('all')
  const [index, setIndex] = useState<number | null>(null)

  const items = useMemo(() => (category === 'all' ? galleryItems : galleryItems.filter((i) => i.category === category)), [category])
  const photos = useMemo(() => items.map((i) => i.photo), [items])
  const available = useMemo(
    () => galleryCategories.filter((c) => c.key === 'all' || galleryItems.some((i) => i.category === c.key)),
    [],
  )

  return (
    <>
      <Seo
        title="Галерея"
        description="Фотогалерея торгового дому «Фортеця» у Пилиповичах: супермаркет, будівельно-господарський маркет, ресторан, готель, пекарня."
        path="/gallery"
      />
      <PageHero eyebrow="Галерея" title="ФОТО *КОМПЛЕКСУ*" text="Добірка кадрів торгового дому «Фортеця» та його напрямків." />

      <section aria-label="Фотографії" className="relative pb-28">
        <div className="container-x">
          <div role="group" aria-label="Фільтр за напрямком" className="scrollbar-none -mx-5 mb-10 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
            {available.map((c) => (
              <button
                key={c.key}
                type="button"
                aria-pressed={category === c.key}
                onClick={() => setCategory(c.key)}
                data-cursor="link"
                className={cn(
                  'relative shrink-0 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors duration-300',
                  category === c.key ? 'border-transparent text-ink' : 'border-white/15 text-white/75 hover:border-gold/50 hover:text-white',
                )}
              >
                {category === c.key && (
                  <motion.span layoutId="gallery-filter" className="absolute inset-0 -z-0 rounded-full bg-gold" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                )}
                <span className="relative z-10">{c.label}</span>
              </button>
            ))}
          </div>

          <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3 lg:gap-5">
            <AnimatePresence initial={false}>
              {items.map((item, i) => (
                <motion.li
                  key={`${item.category}-${item.photo.src}`}
                  initial={{ opacity: 0, y: 40, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  viewport={{ once: true, margin: '0px 0px -8% 0px' }}
                  transition={{ duration: 0.9, ease: EASE, delay: (i % 3) * 0.08 }}
                  className="mb-4 break-inside-avoid lg:mb-5"
                >
                  <button
                    type="button"
                    onClick={() => setIndex(i)}
                    data-cursor="link"
                    aria-label={`Відкрити фото на весь екран: ${item.photo.alt}`}
                    className="group relative block w-full overflow-hidden rounded-3xl border border-white/10 text-left"
                    style={{ aspectRatio: `${item.photo.width} / ${item.photo.height}` }}
                  >
                    <SmartImage photo={item.photo} className="h-full w-full" imgClassName="transition-transform duration-[1500ms] ease-out group-hover:scale-110" />
                    <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <span className="glass absolute bottom-4 right-4 grid h-10 w-10 translate-y-2 place-items-center rounded-full opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      <Maximize2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
      </section>

      <Lightbox photos={photos} index={index} onClose={() => setIndex(null)} onChange={setIndex} />
    </>
  )
}
