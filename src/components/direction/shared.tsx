import { Link } from 'react-router-dom'
import { ChevronRight, MapPin, Phone } from 'lucide-react'
import { Button } from '../ui/Button'
import { mapRouteUrl, site } from '../../data/site'
import type { Direction } from '../../data/types'

export function Breadcrumb({ direction, className }: { direction: Direction; className?: string }) {
  return (
    <nav aria-label="Хлібні крихти" className={className}>
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-white/55">
        <li>
          <Link to="/" className="transition-colors hover:text-gold">
            Головна
          </Link>
        </li>
        <ChevronRight className="h-3 w-3" aria-hidden="true" />
        <li>
          <Link to="/#directions" className="transition-colors hover:text-gold">
            Напрямки
          </Link>
        </li>
        <ChevronRight className="h-3 w-3" aria-hidden="true" />
        <li aria-current="page" className="text-gold">
          {direction.name}
        </li>
      </ol>
    </nav>
  )
}

/** Підбирає розмір заголовка за довжиною назви, щоб довгі слова не вилазили за екран. */
export function titleSize(name: string): string {
  return name.length > 26
    ? 'text-[clamp(2rem,6.4vw,5.4rem)]'
    : name.length > 16
      ? 'text-[clamp(2.4rem,7.2vw,6.4rem)]'
      : 'text-[clamp(3rem,9vw,8rem)]'
}

export function HeroActions({ className }: { className?: string }) {
  return (
    <div className={className}>
      <Button href={site.phone.href} size="lg" icon={<Phone className="h-4 w-4" />}>
        Зателефонувати
      </Button>
      <Button href={mapRouteUrl()} external size="lg" variant="glass" icon={<MapPin className="h-4 w-4" />}>
        Як нас знайти
      </Button>
    </div>
  )
}
