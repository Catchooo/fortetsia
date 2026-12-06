import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { Eyebrow } from '../ui/Eyebrow'
import { ParallaxImage } from '../ui/SmartImage'
import { Reveal, Stagger, StaggerItem } from '../ui/Reveal'
import { RevealText } from '../ui/RevealText'
import { directions } from '../../data/directions'
import { images } from '../../data/images'
import { site } from '../../data/site'

/** Асиметрична секція «Про нас»: велике фото, великий заголовок, короткий текст, декор. */
export function About() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 140])
  const decoY = useTransform(scrollYProgress, [0, 1], ['10%', '-14%'])
  const wordY = useTransform(scrollYProgress, [0, 1], ['6%', '-8%'])

  return (
    <section id="about" ref={ref} aria-labelledby="about-title" className="section relative scroll-mt-16 overflow-hidden bg-ink-2">
      <div aria-hidden="true" className="fade-top pointer-events-none absolute inset-x-0 top-0 h-44" />
      <div aria-hidden="true" className="fade-bottom pointer-events-none absolute inset-x-0 bottom-0 h-44" />

      {/* Декор: гігантське слово, обертове кільце, золоте свічення */}
      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { y: wordY }}
        className="pointer-events-none absolute -left-8 top-24 hidden select-none font-display text-[16rem] font-semibold leading-none text-white/[0.025] [writing-mode:vertical-rl] xl:block"
      >
        ФОРТЕЦЯ
      </motion.div>
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 200 200"
        style={reduce ? undefined : { rotate: ringRotate, y: decoY }}
        className="pointer-events-none absolute -right-20 top-16 h-72 w-72 text-gold/30"
      >
        <circle cx="100" cy="100" r="98" fill="none" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 6" />
        <circle cx="100" cy="100" r="74" fill="none" stroke="currentColor" strokeWidth="0.6" />
        <path d="M100 2v22M100 176v22M2 100h22M176 100h22" stroke="currentColor" strokeWidth="1" />
      </motion.svg>
      <div aria-hidden="true" className="pointer-events-none absolute left-1/3 top-1/2 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />

      <div className="container-x relative grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
        <Reveal className="relative lg:col-span-6" y={50}>
          <div className="relative">
            <ParallaxImage photo={images.aboutMain} className="aspect-[4/5] rounded-[2rem] sm:rounded-[2.5rem]" amount={7} />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/15 sm:rounded-[2.5rem]" />

            <div className="absolute -bottom-10 -right-3 hidden w-[46%] sm:block lg:-right-10">
              <ParallaxImage photo={images.aboutDetail} className="aspect-[4/3] rounded-3xl border-[6px] border-ink-2 shadow-2xl" amount={9} />
            </div>

            <div className="glass absolute -left-2 bottom-8 rounded-2xl px-5 py-4 sm:-left-6">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-gold">Розташування</p>
              <p className="mt-1 font-display text-xl">Пилиповичі, Київська область</p>
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-6 lg:pl-10">
          <Eyebrow>{site.about.eyebrow}</Eyebrow>
          <RevealText
            id="about-title"
            as="h2"
            text={site.about.title}
            className="mt-6 text-[clamp(2.5rem,5.6vw,5.2rem)] uppercase"
          />
          <Reveal delay={0.2} className="mt-8 max-w-xl">
            <p className="text-lg leading-relaxed text-white/75">{site.about.text}</p>
          </Reveal>

          <Stagger className="mt-10 flex flex-wrap gap-2.5" stagger={0.08} delay={0.3} as="ul">
            {directions.map((d) => (
              <StaggerItem as="li" key={d.slug} y={16}>
                <Link
                  to={`/directions/${d.slug}`}
                  data-cursor="link"
                  className="glass inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm text-white/85 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/60 hover:text-gold-light"
                >
                  <d.icon className="h-4 w-4 text-gold" aria-hidden="true" />
                  {d.name}
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  )
}
