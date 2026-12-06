import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ParallaxImage } from '../ui/SmartImage'
import { RevealText } from '../ui/RevealText'
import { Breadcrumb, HeroActions, titleSize } from './shared'
import { cn } from '../../lib/cn'
import { EASE } from '../../lib/motion'
import type { Direction } from '../../data/types'

interface HeroProps {
  direction: Direction
}

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 26 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, ease: EASE, delay },
})

/* ───────────── 01 · Супермаркет — «split»: великий контурний номер + вертикальні кадри ───────────── */
export function SplitHero({ direction }: HeroProps) {
  const second = direction.gallery[0]
  return (
    <section className="relative overflow-hidden pb-20 pt-32 lg:pb-28 lg:pt-40">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-20 h-[30rem] w-[30rem] animate-float rounded-full bg-gold/10 blur-3xl" />
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-12">
        <div className="relative lg:col-span-6">
          <motion.span
            aria-hidden="true"
            className="text-outline pointer-events-none absolute -left-3 -top-24 select-none font-display text-[clamp(9rem,22vw,20rem)] font-semibold leading-none sm:-top-32"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.4, ease: EASE }}
          >
            {direction.number}
          </motion.span>
          <div className="relative">
            <Breadcrumb direction={direction} />
            <motion.p className="eyebrow mt-8" {...fadeUp(0.2)}>
              Напрямок {direction.number}
            </motion.p>
            <RevealText as="h1" text={direction.name} immediate delay={0.3} className={cn('mt-5 font-medium uppercase', titleSize(direction.name))} />
            <motion.p className="mt-7 max-w-md text-lg leading-relaxed text-white/75" {...fadeUp(0.9)}>
              {direction.description}
            </motion.p>
            <HeroActions className="mt-9 flex flex-wrap gap-3" />
          </div>
        </div>

        <motion.div
          className="relative lg:col-span-6"
          initial={{ opacity: 0, y: 60, clipPath: 'inset(12% 8% 12% 8% round 2rem)' }}
          animate={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0% round 0rem)' }}
          transition={{ duration: 1.6, ease: EASE, delay: 0.2 }}
        >
          <ParallaxImage photo={direction.cover} priority className="aspect-[4/5] rounded-[2.2rem] lg:ml-auto lg:w-[88%]" amount={6} />
          {second && (
            <div className="absolute -bottom-8 left-0 hidden w-[42%] sm:block">
              <ParallaxImage photo={second} className="aspect-[4/5] rounded-3xl border-[6px] border-ink shadow-2xl" amount={9} />
            </div>
          )}
        </motion.div>
      </div>
    </section>
  )
}

/* ───────────── 02 · Будівельний маркет — «blueprint»: креслярська сітка, зрізані кути, лінії що «малюються» ───────────── */
export function BlueprintHero({ direction }: HeroProps) {
  const corners = ['left-4 top-28', 'right-4 top-28', 'left-4 bottom-6', 'right-4 bottom-6']
  return (
    <section className="relative overflow-hidden pb-20 pt-32 lg:pb-28 lg:pt-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70 [background-image:linear-gradient(rgba(255,255,255,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.055)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_60%_40%,black,transparent_75%)]"
      />
      {corners.map((pos) => (
        <span key={pos} aria-hidden="true" className={cn('pointer-events-none absolute hidden h-4 w-4 sm:block', pos)}>
          <span className="absolute left-1/2 top-0 h-full w-px bg-gold/50" />
          <span className="absolute left-0 top-1/2 h-px w-full bg-gold/50" />
        </span>
      ))}

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Breadcrumb direction={direction} />
          <motion.p className="mt-8 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-gold" {...fadeUp(0.2)}>
            <span className="rounded border border-gold/50 px-2 py-0.5">{direction.number}</span>
            <span className="h-px w-10 bg-gold/50" />
            <span>{direction.description.replace(/\.$/, '')}</span>
          </motion.p>
          <RevealText as="h1" text={direction.name} immediate delay={0.3} className={cn('mt-6 font-medium uppercase', titleSize(direction.name))} />
          <motion.p className="mt-7 max-w-lg text-lg leading-relaxed text-white/75" {...fadeUp(0.9)}>
            {direction.lead}
          </motion.p>
          <HeroActions className="mt-9 flex flex-wrap gap-3" />
        </div>

        <motion.div className="relative lg:col-span-5" {...fadeUp(0.3)}>
          <div className="relative aspect-[5/6]">
            <div className="absolute inset-0 [clip-path:polygon(0_0,92%_0,100%_8.33%,100%_100%,8%_100%,0_91.67%)]">
              <ParallaxImage photo={direction.cover} priority className="h-full w-full" amount={6} />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
            </div>
            <svg aria-hidden="true" viewBox="0 0 100 120" preserveAspectRatio="none" className="pointer-events-none absolute -inset-2 h-[calc(100%+1rem)] w-[calc(100%+1rem)] overflow-visible">
              <motion.path
                d="M0 0H92L100 10V120H8L0 110Z"
                fill="none"
                stroke="#D6B36A"
                strokeWidth="1.2"
                vectorEffect="non-scaling-stroke"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 2.2, ease: EASE, delay: 0.6 }}
              />
            </svg>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* ───────────── 04 · Готель — «immersive»: повноекранний кадр, центрований напис, скляна панель ───────────── */
export function ImmersiveHero({ direction }: HeroProps) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const photo = direction.cover

  return (
    <section ref={ref} className="relative isolate flex min-h-[100svh] items-end justify-center overflow-hidden pb-16 pt-32 text-center">
      <motion.div className="absolute inset-0 -z-10" style={reduce ? undefined : { y }}>
        <motion.img
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          fetchPriority="high"
          className="h-[118%] w-full object-cover"
          initial={{ scale: 1.25, opacity: 0 }}
          animate={{ scale: 1.03, opacity: 1 }}
          transition={{ duration: 3, ease: EASE }}
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/40 to-ink/60" />
      <div aria-hidden="true" className="absolute left-1/2 top-1/3 -z-10 h-72 w-72 -translate-x-1/2 animate-float rounded-full bg-gold/15 blur-[100px]" />
      <span aria-hidden="true" className="absolute inset-y-24 left-6 hidden w-px bg-gradient-to-b from-transparent via-gold/50 to-transparent lg:block" />
      <span aria-hidden="true" className="absolute inset-y-24 right-6 hidden w-px bg-gradient-to-b from-transparent via-gold/50 to-transparent lg:block" />

      <div className="container-x flex flex-col items-center">
        <Breadcrumb direction={direction} className="mb-8" />
        <motion.p className="eyebrow" {...fadeUp(0.4)}>
          Напрямок {direction.number}
        </motion.p>
        <RevealText as="h1" text={direction.name} immediate delay={0.5} className={cn('mt-6 max-w-5xl font-medium uppercase tracking-[0.04em]', titleSize(direction.name))} />
        <motion.div className="glass mt-10 w-full max-w-2xl rounded-[2rem] p-7 sm:p-9" {...fadeUp(1.2)}>
          <p className="text-lg leading-relaxed text-white/85">{direction.lead}</p>
          <HeroActions className="mt-7 flex flex-wrap justify-center gap-3" />
        </motion.div>
      </div>
    </section>
  )
}

/* ───────────── 05 · Пекарня — «warm»: арочна рамка, обертовий круговий напис, тепле свічення ───────────── */
export function WarmHero({ direction }: HeroProps) {
  const label = 'ХЛІБОБУЛОЧНА · КОНДИТЕРСЬКА · ПРОДУКЦІЯ · '
  return (
    <section className="relative overflow-hidden pb-20 pt-32 lg:pb-28 lg:pt-40">
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 top-10 h-[34rem] w-[34rem] animate-float rounded-full bg-[radial-gradient(circle,rgba(226,160,90,0.22),transparent_65%)] blur-2xl" />
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-12">
        <div className="order-2 lg:order-1 lg:col-span-6">
          <Breadcrumb direction={direction} />
          <motion.p className="eyebrow mt-8" {...fadeUp(0.2)}>
            Напрямок {direction.number}
          </motion.p>
          <RevealText as="h1" text={direction.name} immediate delay={0.3} className={cn('mt-5 font-medium uppercase', titleSize(direction.name))} />
          <motion.p className="mt-7 max-w-md text-lg leading-relaxed text-white/75" {...fadeUp(0.9)}>
            {direction.lead}
          </motion.p>
          <HeroActions className="mt-9 flex flex-wrap gap-3" />
        </div>

        <motion.div
          className="relative order-1 mx-auto w-full max-w-md lg:order-2 lg:col-span-6 lg:max-w-lg"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: EASE, delay: 0.2 }}
        >
          <div className="relative rounded-t-[999px] border border-gold/30 p-3">
            <ParallaxImage photo={direction.cover} priority className="aspect-[3/4] rounded-t-[999px]" amount={6} />
          </div>
          <div aria-hidden="true" className="absolute -bottom-10 -left-8 h-32 w-32 text-gold sm:h-40 sm:w-40 lg:-left-14">
            <div className="glass absolute inset-3 rounded-full" />
            <svg viewBox="0 0 200 200" className="absolute inset-0 animate-spin-slow">
              <defs>
                <path id="warm-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
              </defs>
              <text fill="currentColor" fontSize="12" fontWeight="600" className="font-sans">
                <textPath href="#warm-circle" textLength="486" lengthAdjust="spacing">
                  {label}
                </textPath>
              </text>
            </svg>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
