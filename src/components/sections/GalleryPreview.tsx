import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Button } from '../ui/Button'
import { Eyebrow } from '../ui/Eyebrow'
import { Reveal } from '../ui/Reveal'
import { RevealText } from '../ui/RevealText'
import { SmartImage } from '../ui/SmartImage'
import { images } from '../../data/images'

/** Фото, що виносяться на головну. Змінюйте тут, щоб підібрати найкращі кадри. */
const tiles = [
  { photo: images.restaurant.hall1, className: 'col-span-2 row-span-2 md:col-span-3 md:row-span-2', delay: 0 },
  { photo: images.hotel[1], className: 'col-span-1 row-span-2 md:col-span-2 md:row-span-2', delay: 0.08 },
  { photo: images.bakery[2], className: 'col-span-1 row-span-1 md:col-span-1 md:row-span-1', delay: 0.16 },
  { photo: images.supermarket[2], className: 'col-span-1 row-span-1 md:col-span-3 md:row-span-1', delay: 0.12 },
  { photo: images.restaurant.terrace1, className: 'col-span-1 row-span-1 md:col-span-3 md:row-span-1', delay: 0.2 },
]

export function GalleryPreview() {
  return (
    <section id="gallery-preview" aria-labelledby="gallery-preview-title" className="section relative scroll-mt-16 overflow-hidden bg-ink-2">
      <div aria-hidden="true" className="fade-top pointer-events-none absolute inset-x-0 top-0 h-40" />
      <div aria-hidden="true" className="fade-bottom pointer-events-none absolute inset-x-0 bottom-0 h-40" />
      <div className="container-x relative">
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Eyebrow>Галерея</Eyebrow>
            <RevealText id="gallery-preview-title" text="ФОТО З *ФОРТЕЦІ*" className="mt-6 text-[clamp(2.4rem,5.6vw,5.2rem)] uppercase" />
          </div>
          <Reveal delay={0.1}>
            <Button to="/gallery" variant="glass" arrow>
              Уся галерея
            </Button>
          </Reveal>
        </div>

        <ul className="grid auto-rows-[10rem] grid-cols-2 gap-3 sm:auto-rows-[12rem] md:grid-cols-6 md:gap-4 lg:auto-rows-[14rem]">
          {tiles.map(({ photo, className, delay }) => (
            <Reveal as="li" key={photo.src} className={className} delay={delay} y={40}>
              <Link
                to="/gallery"
                data-cursor="link"
                aria-label={`Відкрити галерею: ${photo.alt}`}
                className="group relative block h-full overflow-hidden rounded-3xl border border-white/10"
              >
                <SmartImage photo={photo} className="h-full w-full" imgClassName="transition-transform duration-[1400ms] ease-out group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-30" />
                <span className="glass absolute bottom-3 right-3 grid h-10 w-10 translate-y-2 place-items-center rounded-full opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
