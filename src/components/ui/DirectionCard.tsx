import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { SmartImage } from './SmartImage'
import { TiltCard } from './TiltCard'
import { cn } from '../../lib/cn'
import type { Direction } from '../../data/types'

interface DirectionCardProps {
  direction: Direction
  className?: string
  /** Велика (акцентна) картка — для ресторану. */
  featured?: boolean
}

/** Інтерактивна картка напрямку: нахил, zoom фото, зміна градієнта, світловий ефект. */
export function DirectionCard({ direction, className, featured = false }: DirectionCardProps) {
  const Icon = direction.icon
  return (
    <TiltCard className={cn('h-full rounded-[2rem]', className)}>
      <article
        className={cn(
          'relative h-full overflow-hidden rounded-[2rem] border border-white/10 bg-ink-2',
          featured ? 'min-h-[28rem] sm:min-h-[34rem] lg:min-h-[38rem]' : 'min-h-[26rem] lg:min-h-[32rem]',
        )}
      >
        <SmartImage
          photo={direction.cover}
          className="absolute inset-0"
          imgClassName="transition-transform duration-[1400ms] ease-out group-hover:scale-110"
          sizes={featured ? '(min-width: 1024px) 1200px, 100vw' : '(min-width: 1024px) 700px, 100vw'}
        />

        {/* Градієнти: базовий та «золотий» при наведенні */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/10" />
        <div className="absolute inset-0 bg-gradient-to-tr from-gold/30 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

        <div className="relative z-10 flex h-full min-h-[inherit] flex-col justify-between p-6 sm:p-8">
          <div className="flex items-start justify-between">
            <span className="font-display text-5xl font-medium leading-none text-white/25 transition-colors duration-500 group-hover:text-gold/70">
              {direction.number}
            </span>
            <span className="glass grid h-12 w-12 place-items-center rounded-full text-gold transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
          </div>

          <div>
            <h3
              className={cn(
                'font-display font-medium uppercase leading-[0.98] transition-transform duration-700 ease-out group-hover:-translate-y-1',
                featured ? 'text-[clamp(2.2rem,5vw,4.4rem)]' : 'text-[clamp(1.8rem,3vw,2.7rem)]',
              )}
            >
              {direction.name}
            </h3>
            <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-white/75">{direction.description}</p>

            <Link
              to={`/directions/${direction.slug}`}
              data-cursor="link"
              aria-label={`Детальніше: ${direction.name}`}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-5 py-2.5 text-sm font-semibold backdrop-blur transition-all duration-500 after:absolute after:inset-0 after:content-[''] group-hover:border-gold group-hover:bg-gold group-hover:text-ink"
            >
              Детальніше
              <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    </TiltCard>
  )
}
