import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '../../lib/cn'

type Variant = 'primary' | 'glass' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps {
  children: ReactNode
  variant?: Variant
  size?: Size
  className?: string
  /** Внутрішній маршрут (react-router). */
  to?: string
  /** Зовнішнє посилання, tel:, mailto: тощо. */
  href?: string
  external?: boolean
  onClick?: () => void
  icon?: ReactNode
  arrow?: boolean
  ariaLabel?: string
}

const base =
  'group/btn relative inline-flex select-none items-center justify-center overflow-hidden rounded-full font-semibold tracking-wide whitespace-nowrap transition-[transform,background-color,border-color,color,box-shadow] duration-500 ease-out active:scale-[0.97]'

const variants: Record<Variant, string> = {
  primary:
    'bg-gold text-ink shadow-[0_10px_40px_-10px_rgb(214_179_106/0.65)] hover:bg-gold-light hover:shadow-[0_14px_50px_-8px_rgb(214_179_106/0.8)]',
  glass: 'glass text-white hover:border-gold/60 hover:text-gold-light',
  ghost: 'text-white/85 hover:text-gold-light',
}

const sizes: Record<Size, string> = {
  sm: 'h-10 px-5 text-[0.82rem]',
  md: 'h-12 px-7 text-[0.9rem]',
  lg: 'h-14 px-9 text-[0.95rem]',
}

/** Єдина кнопка/посилання сайту: мікроанімація стрілки та «блиск» при наведенні. */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  to,
  href,
  external,
  onClick,
  icon,
  arrow,
  ariaLabel,
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className)

  const content = (
    <>
      {variant !== 'ghost' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 transition-all duration-1000 ease-out group-hover/btn:left-[130%] group-hover/btn:opacity-100"
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2.5">
        {icon && <span className="transition-transform duration-500 group-hover/btn:scale-110 group-hover/btn:-rotate-6">{icon}</span>}
        {children}
        {arrow && (
          <ArrowUpRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-500 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
          />
        )}
      </span>
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick} aria-label={ariaLabel} data-cursor="link">
        {content}
      </Link>
    )
  }
  if (href) {
    return (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        aria-label={ariaLabel}
        data-cursor="link"
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
      </a>
    )
  }
  return (
    <button type="button" className={classes} onClick={onClick} aria-label={ariaLabel} data-cursor="link">
      {content}
    </button>
  )
}
