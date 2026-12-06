import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowRight, MapPin } from 'lucide-react'
import { Button } from '../ui/Button'
import { RevealText } from '../ui/RevealText'
import { directions } from '../../data/directions'
import { images } from '../../data/images'
import { site } from '../../data/site'
import { EASE } from '../../lib/motion'

/** Cinematic hero: «розкриття» кадру, повільний zoom-in, паралакс, маскований заголовок. */
export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '16%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const photo = images.hero

  return (
    <section id="hero" ref={ref} aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] items-end overflow-hidden">
      {/* Фото: розкриття рамки + повільний zoom-in + паралакс */}
      <motion.div
        className="absolute inset-0 -z-10"
        initial={{ clipPath: 'inset(7% 5% 7% 5% round 2.5rem)' }}
        animate={{ clipPath: 'inset(0% 0% 0% 0% round 0rem)' }}
        transition={{ duration: 1.8, ease: EASE }}
      >
        <motion.div className="h-full w-full" style={reduce ? undefined : { y: imageY }}>
          <motion.img
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            fetchPriority="high"
            decoding="async"
            className="h-[115%] w-full object-cover"
            initial={{ scale: 1.28 }}
            animate={{ scale: 1.04 }}
            transition={{ duration: 3.2, ease: EASE }}
          />
        </motion.div>
        {/* Градієнти: читабельність тексту + плавний перехід у наступну секцію */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/45 to-ink/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-ink/50" />
        <div className="absolute -bottom-32 left-1/2 h-72 w-[70%] -translate-x-1/2 rounded-full bg-gold/20 blur-[110px]" />
      </motion.div>

      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-1/4 -z-10 h-96 w-96 animate-float rounded-full bg-gold/10 blur-3xl" />

      <motion.div
        className="container-x relative pb-28 pt-40 sm:pb-32 lg:pb-24"
        style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.p
              className="eyebrow"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.7 }}
            >
              {site.hero.eyebrow}
            </motion.p>

            <RevealText
              id="hero-title"
              as="h1"
              text={site.hero.title}
              immediate
              delay={0.9}
              stagger={0.09}
              className="mt-6 text-[clamp(2.7rem,8.2vw,7.6rem)] font-medium uppercase leading-[0.92]"
            />

            <motion.p
              className="mt-8 max-w-xl text-[1.05rem] leading-relaxed text-white/80 sm:text-lg"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: 1.9 }}
            >
              {site.hero.subtitle}
            </motion.p>

            <motion.div
              className="mt-10 flex flex-wrap gap-3"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: 2.15 }}
            >
              <Button to="/#directions" size="lg" arrow>
                {site.hero.primaryCta}
              </Button>
              <Button to="/contacts" size="lg" variant="glass" icon={<MapPin className="h-4 w-4" />}>
                {site.hero.secondaryCta}
              </Button>
            </motion.div>
          </div>

          {/* Швидкі посилання на напрямки (скляна панель) */}
          <motion.nav
            aria-label="Швидкий перехід до напрямків"
            className="glass hidden rounded-3xl p-6 lg:col-span-4 lg:block"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: EASE, delay: 2.35 }}
          >
            <p className="mb-4 text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-gold">Напрямки</p>
            <ul className="divide-y divide-white/10">
              {directions.map((d) => (
                <li key={d.slug}>
                  <Link to={`/directions/${d.slug}`} className="group flex items-center justify-between gap-3 py-3 text-sm text-white/85 transition-colors hover:text-gold-light" data-cursor="link">
                    <span className="flex items-center gap-3">
                      <span className="text-[0.7rem] tabular-nums text-gold/70">{d.number}</span>
                      {d.name}
                    </span>
                    <ArrowRight className="h-4 w-4 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>
        </div>
      </motion.div>

      {/* Індикатор прокручування */}
      <motion.div
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 sm:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.8, duration: 1 }}
      >
        <Link
          to="/#about"
          aria-label="Прокрутити вниз до розділу «Про нас»"
          className="flex flex-col items-center gap-3 text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-white/60 transition-colors hover:text-gold"
          data-cursor="link"
        >
          Прокрутіть
          <span className="relative block h-10 w-6 rounded-full border border-white/30">
            <span className="absolute left-1/2 top-2 h-1.5 w-1.5 -translate-x-1/2 animate-scroll-dot rounded-full bg-gold" />
          </span>
        </Link>
      </motion.div>
    </section>
  )
}
