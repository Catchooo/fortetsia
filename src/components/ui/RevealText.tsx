import { Fragment, type ElementType } from 'react'
import { motion } from 'motion/react'
import { cn } from '../../lib/cn'
import { EASE } from '../../lib/motion'

interface RevealTextProps {
  /** Текст. Слова між *зірочками* виділяються золотим курсивом. */
  text: string
  id?: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div'
  className?: string
  emClassName?: string
  /** Затримка перед стартом, с. */
  delay?: number
  /** Інтервал між словами, с. */
  stagger?: number
  /** true — грати одразу при завантаженні (hero), false — при появі у вʼюпорті. */
  immediate?: boolean
}

interface Token {
  word: string
  em: boolean
  space: boolean
}

function tokenize(text: string): Token[] {
  const tokens: Token[] = []
  text.split('*').forEach((chunk, i) => {
    const em = i % 2 === 1
    chunk
      .split(/\s+/)
      .filter(Boolean)
      .forEach((word) => {
        // Довгі слова з дефісом ділимо, щоб вони могли переноситись на мобільних.
        const parts = word.match(/[^-]+-?/g) ?? [word]
        parts.forEach((part, index) => {
          tokens.push({ word: part, em, space: index === parts.length - 1 })
        })
      })
  })
  return tokens
}

/** Заголовок з ефектом «розкриття»: кожне слово виїжджає з-за маски. */
export function RevealText({
  text,
  id,
  as = 'h2',
  className,
  emClassName = 'italic text-gold-gradient pr-[0.06em]',
  delay = 0,
  stagger = 0.07,
  immediate = false,
}: RevealTextProps) {
  const Tag = as as ElementType
  const tokens = tokenize(text)
  const plain = text.replace(/\*/g, '')

  return (
    <Tag id={id} className={className}>
      <span className="sr-only">{plain}</span>
      <span aria-hidden="true">
        {tokens.map((token, i) => (
          <Fragment key={`${token.word}-${i}`}>
            {/* Паддінг + негативний margin не обрізають діакритику (Й, Ї, Ґ) у масці */}
            <span className="-mt-[0.2em] -mb-[0.16em] inline-block overflow-hidden pt-[0.2em] pb-[0.16em] align-bottom">
              <motion.span
                className={cn('inline-block will-change-transform', token.em && emClassName)}
                initial={{ y: '118%' }}
                {...(immediate
                  ? { animate: { y: 0 } }
                  : { whileInView: { y: 0 }, viewport: { once: true, margin: '0px 0px -10% 0px' } })}
                transition={{ duration: 1.15, ease: EASE, delay: delay + i * stagger }}
              >
                {token.word}
              </motion.span>
            </span>
            {token.space && i < tokens.length - 1 ? ' ' : ''}
          </Fragment>
        ))}
      </span>
    </Tag>
  )
}
