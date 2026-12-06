import { useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ChevronLeft, ChevronRight, MapPin, Phone } from 'lucide-react'
import { Breadcrumb, HeroActions } from '../components/direction/shared'
import { DirectionCTA, OtherDirections } from '../components/direction/DirectionSections'
import { ContactBlock } from '../components/ui/ContactBlock'
import { Eyebrow } from '../components/ui/Eyebrow'
import { Lightbox } from '../components/ui/Lightbox'
import { Reveal } from '../components/ui/Reveal'
import { RevealText } from '../components/ui/RevealText'
import { ParallaxImage, SmartImage } from '../components/ui/SmartImage'
import { Seo } from '../components/ui/Seo'
import { Button } from '../components/ui/Button'
import { getDirection } from '../data/directions'
import { restaurant, restaurantAllPhotos } from '../data/restaurant'
import { mapRouteUrl, site } from '../data/site'
import { EASE } from '../lib/motion'
import { cn } from '../lib/cn'
import type { Photo } from '../data/types'
import NotFound from './NotFound'

/** Кнопка-фото, що відкриває лайтбокс з усіма фото ресторану. */
function ZoomPhoto({ photo, onOpen, className }: { photo: Photo; onOpen: (photo: Photo) => void; className?: string }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(photo)}
      data-cursor="link"
      aria-label={`Відкрити фото на весь екран: ${photo.alt}`}
      className={cn('group relative block w-full overflow-hidden text-left', className)}
    >
      <SmartImage photo={photo} className="h-full w-full" imgClassName="transition-transform duration-[1600ms] ease-out group-hover:scale-110" />
      <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </button>
  )
}

export default function RestaurantPage() {
  const direction = getDirection('restaurant')
  const heroRef = useRef<HTMLElement>(null)
  const strip = useRef<HTMLUListElement>(null)
  const reduce = useReducedMotion()
  const [lightbox, setLightbox] = useState<number | null>(null)

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%'])
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0])

  if (!direction) return <NotFound />

  const open = (photo: Photo) => {
    const i = restaurantAllPhotos.findIndex((p) => p.src === photo.src)
    setLightbox(i >= 0 ? i : 0)
  }
  const scrollStrip = (dir: number) => {
    const el = strip.current
    if (el) el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.8, 520), behavior: 'smooth' })
  }

  const { atmosphere, halls, terrace, interior } = restaurant

  return (
    <>
      <Seo title={direction.name} description={direction.seoDescription} image={restaurant.heroPhoto.src} path="/directions/restaurant" />

      {/* ═══════════ HERO ═══════════ */}
      <section ref={heroRef} aria-labelledby="restaurant-title" className="relative isolate flex min-h-[100svh] items-end overflow-hidden">
        <motion.div
          className="absolute inset-0 -z-10"
          initial={{ clipPath: 'inset(8% 6% 8% 6% round 2.5rem)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0% round 0rem)' }}
          transition={{ duration: 1.8, ease: EASE }}
        >
          <motion.div className="h-full w-full" style={reduce ? undefined : { y: imageY }}>
            <motion.img
              src={restaurant.heroPhoto.src}
              alt={restaurant.heroPhoto.alt}
              width={restaurant.heroPhoto.width}
              height={restaurant.heroPhoto.height}
              fetchPriority="high"
              className="h-[118%] w-full object-cover"
              initial={{ scale: 1.3 }}
              animate={{ scale: 1.04 }}
              transition={{ duration: 3.4, ease: EASE }}
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-ink/55" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/70 to-transparent" />
          <div className="absolute bottom-0 left-1/3 h-72 w-[60%] rounded-full bg-gold/20 blur-[110px]" />
        </motion.div>

        {/* Підвішені «лампи» — акцент ресторану */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-[5] hidden justify-around px-[10%] lg:flex">
          {[0.16, 0.26, 0.2, 0.3, 0.18].map((h, i) => (
            <motion.span
              key={i}
              className="flex flex-col items-center"
              initial={{ y: '-100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1.6, ease: EASE, delay: 1 + i * 0.12 }}
            >
              <span className="w-px bg-white/25" style={{ height: `${h * 100}vh` }} />
              <span className="h-3 w-3 rounded-full bg-gold-light shadow-[0_0_40px_14px_rgb(214_179_106/0.45)]" />
            </motion.span>
          ))}
        </div>

        <motion.div className="container-x relative pb-24 pt-44 sm:pb-28" style={reduce ? undefined : { y: textY, opacity: textOpacity }}>
          <Breadcrumb direction={direction} />
          <motion.p
            className="eyebrow mt-8"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.7 }}
          >
            Напрямок {direction.number}
          </motion.p>
          <RevealText
            id="restaurant-title"
            as="h1"
            text="РЕСТОРАН *«ФОРТЕЦЯ»*"
            immediate
            delay={0.9}
            stagger={0.12}
            className="mt-5 max-w-5xl text-[clamp(3rem,10.5vw,10rem)] font-medium uppercase leading-[0.9]"
          />
          <motion.p
            className="mt-7 max-w-lg text-lg leading-relaxed text-white/80"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 1.7 }}
          >
            {direction.description}
          </motion.p>
          <motion.ul
            className="mt-6 flex flex-wrap gap-2"
            aria-label="Що пропонує ресторан"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 1.85 }}
          >
            {restaurant.tags.map((tag) => (
              <li key={tag} className="glass rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-light">
                {tag}
              </li>
            ))}
          </motion.ul>
          <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: EASE, delay: 2 }}>
            <HeroActions className="mt-9 flex flex-wrap gap-3" />
          </motion.div>
        </motion.div>
      </section>

      {/* ═══════════ АТМОСФЕРА ═══════════ */}
      <section aria-labelledby="atmosphere-title" className="section relative overflow-hidden bg-ink-2">
        <div aria-hidden="true" className="fade-top pointer-events-none absolute inset-x-0 top-0 h-40" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-1/4 h-96 w-96 animate-float rounded-full bg-gold/10 blur-3xl" />
        <div className="container-x relative grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>{atmosphere.eyebrow}</Eyebrow>
            <RevealText id="atmosphere-title" text={atmosphere.title} className="mt-6 text-[clamp(2.4rem,5vw,4.8rem)] uppercase" />
            <div className="mt-8 max-w-md space-y-4">
              {atmosphere.paragraphs.map((p, i) => (
                <Reveal key={p} delay={0.15 + i * 0.1}>
                  <p className="text-lg leading-relaxed text-white/75">{p}</p>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal className="relative lg:col-span-7" y={50}>
            <ParallaxImage photo={atmosphere.photo} className="aspect-[7/5] rounded-[2.5rem]" amount={7} />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[2.5rem] ring-1 ring-inset ring-white/15" />
            <div className="glass absolute -bottom-6 left-6 hidden rounded-2xl px-5 py-4 sm:block">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-gold">Ресторан «Фортеця»</p>
              <p className="mt-1 font-display text-xl">Харчування · Відпочинок · Свята</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════ ЗАЛИ ═══════════ */}
      <section aria-labelledby="halls-title" className="section relative">
        <div className="container-x">
          <div className="mb-14 lg:mb-20">
            <Eyebrow>{halls.eyebrow}</Eyebrow>
            <RevealText id="halls-title" text={halls.title} className="mt-6 text-[clamp(2.4rem,5.6vw,5.2rem)] uppercase" />
          </div>

          <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
            <Reveal className="lg:col-span-8" y={50}>
              <figure>
                <ZoomPhoto photo={halls.items[0].photo} onOpen={open} className="aspect-[3/2] rounded-[2rem] border border-white/10" />
                <figcaption className="mt-3 text-xs uppercase tracking-[0.22em] text-mist">{halls.items[0].caption}</figcaption>
              </figure>
            </Reveal>
            <Reveal className="lg:col-span-4 lg:mt-24" delay={0.12} y={70}>
              <figure>
                <ZoomPhoto photo={halls.items[1].photo} onOpen={open} className="aspect-[4/5] rounded-[2rem] border border-white/10" />
                <figcaption className="mt-3 text-xs uppercase tracking-[0.22em] text-mist">{halls.items[1].caption}</figcaption>
              </figure>
            </Reveal>
            <Reveal className="lg:col-span-7 lg:col-start-3" delay={0.05} y={50}>
              <figure>
                <ZoomPhoto photo={halls.items[2].photo} onOpen={open} className="aspect-[16/10] rounded-[2rem] border border-white/10" />
                <figcaption className="mt-3 text-xs uppercase tracking-[0.22em] text-mist">{halls.items[2].caption}</figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══════════ ЛІТНЯ ТЕРАСА ═══════════ */}
      <section aria-labelledby="terrace-title" className="section relative overflow-hidden bg-ink-2">
        <div aria-hidden="true" className="fade-top pointer-events-none absolute inset-x-0 top-0 h-40" />
        <div aria-hidden="true" className="fade-bottom pointer-events-none absolute inset-x-0 bottom-0 h-40" />
        <div className="container-x relative grid items-center gap-14 lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <div className="relative">
              <Reveal y={50}>
                <ZoomPhoto photo={terrace.photos[0]} onOpen={open} className="aspect-[3/2] rounded-[2rem] border border-white/10" />
              </Reveal>
              <Reveal className="absolute -bottom-12 right-4 w-[42%] sm:right-[-6%]" delay={0.2} y={60}>
                <ZoomPhoto photo={terrace.photos[1]} onOpen={open} className="aspect-[4/5] rounded-3xl border-[6px] border-ink-2 shadow-2xl" />
              </Reveal>
            </div>
          </div>
          <div className="order-1 lg:order-2 lg:col-span-5 lg:col-start-8">
            <Eyebrow>{terrace.eyebrow}</Eyebrow>
            <RevealText id="terrace-title" text={terrace.title} className="mt-6 text-[clamp(2.4rem,5vw,4.8rem)] uppercase" />
            <Reveal delay={0.2} className="mt-8 max-w-md">
              <p className="text-lg leading-relaxed text-white/75">{terrace.text}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══════════ ГАЛЕРЕЯ ІНТЕР'ЄРУ ═══════════ */}
      <section aria-labelledby="interior-title" className="section relative">
        <div className="container-x">
          <div className="mb-12 flex items-end justify-between gap-6">
            <div>
              <Eyebrow>{interior.eyebrow}</Eyebrow>
              <RevealText id="interior-title" text={interior.title} className="mt-6 text-[clamp(2.4rem,5.6vw,5.2rem)] uppercase" />
            </div>
            <div className="hidden gap-2 sm:flex">
              <button type="button" onClick={() => scrollStrip(-1)} aria-label="Прокрутити галерею назад" className="glass grid h-12 w-12 place-items-center rounded-full transition-colors hover:border-gold/60 hover:text-gold">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button type="button" onClick={() => scrollStrip(1)} aria-label="Прокрутити галерею вперед" className="glass grid h-12 w-12 place-items-center rounded-full transition-colors hover:border-gold/60 hover:text-gold">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
        <ul
          ref={strip}
          className="scrollbar-none flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:px-8 lg:px-12"
          aria-label="Фотографії інтер’єру, горизонтальна прокрутка"
          tabIndex={0}
        >
          {interior.photos.map((photo, i) => (
            <li key={`${photo.src}-${i}`} className={cn('shrink-0 snap-center', i % 2 === 0 ? 'w-[78vw] sm:w-[26rem]' : 'w-[64vw] sm:w-[21rem]')}>
              <ZoomPhoto photo={photo} onOpen={open} className={cn('rounded-3xl border border-white/10', i % 2 === 0 ? 'aspect-[4/5]' : 'aspect-[3/4]')} />
            </li>
          ))}
        </ul>
      </section>

      {/* ═══════════ КОНТАКТИ РЕСТОРАНУ ═══════════ */}
      <section aria-labelledby="restaurant-contact-title" className="section relative bg-ink-2">
        <div aria-hidden="true" className="fade-top pointer-events-none absolute inset-x-0 top-0 h-40" />
        <div className="container-x relative">
          <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <Eyebrow>Контакти</Eyebrow>
              <RevealText id="restaurant-contact-title" text="ЯК ДО НАС *ДОБРАТИСЬ*" className="mt-6 text-[clamp(2.4rem,5.6vw,5.2rem)] uppercase" />
            </div>
            <Reveal delay={0.1} className="flex flex-wrap gap-3">
              <Button href={site.phone.href} icon={<Phone className="h-4 w-4" />}>
                {site.phone.display}
              </Button>
              <Button href={mapRouteUrl()} external variant="glass" icon={<MapPin className="h-4 w-4" />}>
                Маршрут
              </Button>
            </Reveal>
          </div>
          <ContactBlock variant="compact" />
        </div>
      </section>

      <DirectionCTA />
      <OtherDirections current="restaurant" />

      <Lightbox photos={restaurantAllPhotos} index={lightbox} onClose={() => setLightbox(null)} onChange={setLightbox} />
    </>
  )
}
