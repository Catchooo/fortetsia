import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { RevealText } from '../ui/RevealText'
import { EASE } from '../../lib/motion'

interface PageHeroProps {
  eyebrow: string
  title: string
  text?: string
  children?: ReactNode
}

/** Компактний вступний блок для службових сторінок (галерея, контакти, 404). */
export function PageHero({ eyebrow, title, text, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pb-14 pt-36 sm:pt-44">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-24 h-[28rem] w-[28rem] animate-float rounded-full bg-gold/15 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-40 h-80 w-80 animate-float rounded-full bg-white/[0.04] blur-3xl [animation-delay:-6s]" />
      <div className="container-x relative">
        <motion.span
          className="eyebrow"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
        >
          {eyebrow}
        </motion.span>
        <RevealText
          as="h1"
          text={title}
          immediate
          delay={0.2}
          className="mt-6 max-w-5xl text-[clamp(2.8rem,8vw,7rem)] uppercase"
        />
        {text && (
          <motion.p
            className="mt-8 max-w-2xl text-lg leading-relaxed text-mist"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.7 }}
          >
            {text}
          </motion.p>
        )}
        {children && (
          <motion.div
            className="mt-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.85 }}
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  )
}
