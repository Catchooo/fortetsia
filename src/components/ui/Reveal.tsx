import type { ReactNode } from 'react'
import { motion, type Variants } from 'motion/react'
import { EASE, VIEWPORT } from '../../lib/motion'

type Tag = 'div' | 'section' | 'p' | 'li' | 'span' | 'figure' | 'article' | 'ul'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  as?: Tag
}

/** Плавна поява елемента при прокручуванні (один раз). */
export function Reveal({ children, className, delay = 0, y = 32, as = 'div' }: RevealProps) {
  const Component = motion[as] as typeof motion.div
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 1, ease: EASE, delay }}
    >
      {children}
    </Component>
  )
}

interface StaggerProps {
  children: ReactNode
  className?: string
  stagger?: number
  delay?: number
  as?: Tag
}

/** Контейнер, що послідовно відкриває вкладені <StaggerItem>. */
export function Stagger({ children, className, stagger = 0.12, delay = 0, as = 'div' }: StaggerProps) {
  const Component = motion[as] as typeof motion.div
  const variants: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  }
  return (
    <Component className={className} variants={variants} initial="hidden" whileInView="show" viewport={VIEWPORT}>
      {children}
    </Component>
  )
}

interface StaggerItemProps {
  children: ReactNode
  className?: string
  y?: number
  as?: Tag
}

export function StaggerItem({ children, className, y = 36, as = 'div' }: StaggerItemProps) {
  const Component = motion[as] as typeof motion.div
  const variants: Variants = {
    hidden: { opacity: 0, y },
    show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
  }
  return (
    <Component className={className} variants={variants}>
      {children}
    </Component>
  )
}
