import { Link } from 'react-router-dom'
import { cn } from '../../lib/cn'

/** Знак «фортечна стіна із зубцями та брамою». */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn('h-8 w-8 text-gold', className)}>
      <g fill="currentColor">
        <rect x="4" y="5" width="6" height="7" />
        <rect x="13" y="5" width="6" height="7" />
        <rect x="22" y="5" width="6" height="7" />
        <rect x="4" y="12" width="24" height="16" rx="1" />
      </g>
      <path d="M13 28v-6a3 3 0 0 1 6 0v6z" fill="#101114" />
    </svg>
  )
}

export function Logo({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="ТД «Фортеця» — на головну"
      className={cn('group inline-flex items-center gap-3', className)}
      data-cursor="link"
    >
      <LogoMark className="transition-transform duration-700 ease-out group-hover:-translate-y-0.5 group-hover:rotate-[-4deg]" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.65rem] font-semibold tracking-[0.18em] text-white">ФОРТЕЦЯ</span>
        <span className="mt-1 text-[0.58rem] font-semibold uppercase tracking-[0.42em] text-gold">Торговий дім</span>
      </span>
    </Link>
  )
}
