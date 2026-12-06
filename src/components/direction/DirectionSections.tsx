import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Check, ChevronLeft, ChevronRight, MapPin, Phone } from 'lucide-react'
import { Button } from '../ui/Button'
import { Eyebrow } from '../ui/Eyebrow'
import { Lightbox } from '../ui/Lightbox'
import { Reveal, Stagger, StaggerItem } from '../ui/Reveal'
import { RevealText } from '../ui/RevealText'
import { SmartImage } from '../ui/SmartImage'
import { directions } from '../../data/directions'
import { mapRouteUrl, site } from '../../data/site'
import type { Direction, Photo } from '../../data/types'
import { cn } from '../../lib/cn'

/* ───────────── Вступ ───────────── */
export function DirectionIntro({ direction }: { direction: Direction }) {
  return (
    <section aria-labelledby="intro-title" className="relative py-20 lg:py-28">
      <div className="container-x grid items-start gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Eyebrow>Про напрямок</Eyebrow>
          <h2 id="intro-title" className="sr-only">
            Про напрямок: {direction.name}
          </h2>
          <Reveal delay={0.1} className="mt-6">
            <p className="font-display text-[clamp(1.9rem,3.6vw,3.2rem)] font-medium leading-[1.12]">{direction.lead}</p>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-5" delay={0.2}>
          <div className="glass rounded-3xl p-7 sm:p-8">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-gold">Актуальна інформація</p>
            <p className="mt-4 leading-relaxed text-mist">
              Деталі про цей напрямок, режим роботи та умови — за телефоном. Ми з радістю підкажемо.
            </p>
            <a
              href={site.phone.href}
              data-cursor="link"
              className="mt-5 inline-flex items-center gap-3 font-display text-3xl font-medium transition-colors hover:text-gold-light"
            >
              <Phone className="h-5 w-5 text-gold" aria-hidden="true" />
              {site.phone.display}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ───────────── Додаткові факти (показується лише коли в даних є details) ───────────── */
export function DirectionDetails({ direction }: { direction: Direction }) {
  if (direction.details.length === 0) return null
  return (
    <section aria-labelledby="details-title" className="py-16">
      <div className="container-x">
        <RevealText id="details-title" text="ДЕТАЛІ" className="text-[clamp(2rem,4vw,3.5rem)]" />
        <Stagger as="ul" className="mt-8 grid gap-3 sm:grid-cols-2" stagger={0.07}>
          {direction.details.map((item) => (
            <StaggerItem as="li" key={item} y={20} className="glass flex items-start gap-3 rounded-2xl p-5">
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
              <span className="leading-relaxed text-white/85">{item}</span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

/* ───────────── Галерея напрямку (3 варіанти розкладки) ───────────── */
function PhotoButton({ photo, onOpen, className, imgClassName }: { photo: Photo; onOpen: () => void; className?: string; imgClassName?: string }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      data-cursor="link"
      aria-label={`Відкрити фото на весь екран: ${photo.alt}`}
      className={cn('group relative block w-full overflow-hidden text-left', className)}
    >
      <SmartImage photo={photo} className="h-full w-full" imgClassName={cn('transition-transform duration-[1400ms] ease-out group-hover:scale-110', imgClassName)} />
      <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </button>
  )
}

export function DirectionGallery({ direction }: { direction: Direction }) {
  const photos = direction.gallery
  const [index, setIndex] = useState<number | null>(null)
  const scroller = useRef<HTMLUListElement>(null)
  if (photos.length === 0) return null

  const scrollBy = (dir: number) => {
    const el = scroller.current
    if (el) el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.8, 520), behavior: 'smooth' })
  }

  return (
    <section aria-labelledby="dir-gallery-title" className="relative py-16 lg:py-24">
      <div className="container-x">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <Eyebrow>Фото</Eyebrow>
            <RevealText id="dir-gallery-title" text="ГАЛЕРЕЯ *НАПРЯМКУ*" className="mt-5 text-[clamp(2.2rem,4.8vw,4.4rem)] uppercase" />
          </div>
          {direction.galleryLayout === 'carousel' && (
            <div className="hidden gap-2 sm:flex">
              <button type="button" onClick={() => scrollBy(-1)} aria-label="Прокрутити галерею назад" className="glass grid h-12 w-12 place-items-center rounded-full transition-colors hover:border-gold/60 hover:text-gold">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button type="button" onClick={() => scrollBy(1)} aria-label="Прокрутити галерею вперед" className="glass grid h-12 w-12 place-items-center rounded-full transition-colors hover:border-gold/60 hover:text-gold">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>

        {direction.galleryLayout === 'grid' && (
          <Stagger as="ul" className="grid gap-4 md:grid-cols-12" stagger={0.12}>
            {photos.map((photo, i) => (
              <StaggerItem
                as="li"
                key={photo.src}
                className={cn(i % 2 === 0 ? 'md:col-span-7' : 'md:col-span-5')}
              >
                <PhotoButton
                  photo={photo}
                  onOpen={() => setIndex(i)}
                  className={cn('rounded-3xl border border-white/10', i % 2 === 0 ? 'aspect-[16/10]' : 'aspect-[4/5] md:aspect-auto md:h-full')}
                />
              </StaggerItem>
            ))}
          </Stagger>
        )}

        {direction.galleryLayout === 'arches' && (
          <Stagger as="ul" className="grid grid-cols-2 gap-4 sm:gap-8 lg:mx-auto lg:max-w-4xl" stagger={0.15}>
            {photos.map((photo, i) => (
              <StaggerItem as="li" key={photo.src} className={cn(i % 2 === 1 && 'mt-10 sm:mt-16')}>
                <PhotoButton photo={photo} onOpen={() => setIndex(i)} className="aspect-[3/4] rounded-t-[999px] border border-gold/30" />
              </StaggerItem>
            ))}
          </Stagger>
        )}
      </div>

      {direction.galleryLayout === 'carousel' && (
        <ul
          ref={scroller}
          className="scrollbar-none flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:px-8 lg:px-12"
          aria-label="Фотографії напрямку, горизонтальна прокрутка"
          tabIndex={0}
        >
          {photos.map((photo, i) => (
            <li key={photo.src} className="w-[78vw] shrink-0 snap-center sm:w-[26rem]">
              <PhotoButton photo={photo} onOpen={() => setIndex(i)} className="aspect-[4/5] rounded-3xl border border-white/10" />
            </li>
          ))}
        </ul>
      )}

      <Lightbox photos={photos} index={index} onClose={() => setIndex(null)} onChange={setIndex} />
    </section>
  )
}

/* ───────────── Інші напрямки ───────────── */
export function OtherDirections({ current }: { current: string }) {
  const others = directions.filter((d) => d.slug !== current)
  return (
    <section aria-labelledby="other-title" className="relative bg-ink-2 py-20 lg:py-28">
      <div aria-hidden="true" className="fade-top pointer-events-none absolute inset-x-0 top-0 h-32" />
      <div className="container-x relative">
        <RevealText id="other-title" text="ІНШІ *НАПРЯМКИ*" className="text-[clamp(2.2rem,4.8vw,4.4rem)] uppercase" />
        <Stagger as="ul" className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4" stagger={0.1}>
          {others.map((d) => (
            <StaggerItem as="li" key={d.slug}>
              <Link
                to={`/directions/${d.slug}`}
                data-cursor="link"
                className="group relative block aspect-[4/5] overflow-hidden rounded-3xl border border-white/10"
              >
                <SmartImage photo={d.cover} className="absolute inset-0" imgClassName="transition-transform duration-[1400ms] ease-out group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 sm:p-5">
                  <span className="font-display text-xl font-medium uppercase leading-tight sm:text-2xl">{d.name}</span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-gold transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" />
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

/* ───────────── Завершальний заклик ───────────── */
export function DirectionCTA() {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden py-20 lg:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-3xl" />
      <div className="container-x relative">
        <Reveal>
          <div className="glass rounded-[2.5rem] px-6 py-14 text-center sm:px-12">
            <RevealText id="cta-title" text="ЗАВІТАЙТЕ ДО *ФОРТЕЦІ*" className="mx-auto max-w-3xl text-[clamp(2.2rem,5vw,4.6rem)] uppercase" />
            <p className="mx-auto mt-6 max-w-lg text-mist">{site.address.full}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Button href={site.phone.href} size="lg" icon={<Phone className="h-4 w-4" />}>
                {site.phone.display}
              </Button>
              <Button href={mapRouteUrl()} external size="lg" variant="glass" icon={<MapPin className="h-4 w-4" />}>
                Побудувати маршрут
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
