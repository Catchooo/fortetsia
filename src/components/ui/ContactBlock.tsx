import { Check, Clock, Copy, MapPin, Navigation, Phone } from 'lucide-react'
import { Button } from './Button'
import { Reveal, Stagger, StaggerItem } from './Reveal'
import { mapEmbedUrl, mapRouteUrl, site } from '../../data/site'
import { useCopy } from '../../hooks/useCopy'
import { cn } from '../../lib/cn'

interface ContactBlockProps {
  /** compact — для головної, full — для сторінки «Контакти». */
  variant?: 'compact' | 'full'
}

const card = 'glass rounded-3xl p-6 sm:p-7'
const label = 'text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-gold'

/** Адреса, телефон, копіювання адреси, маршрут, графік-заглушка та Google-карта. */
export function ContactBlock({ variant = 'compact' }: ContactBlockProps) {
  const { copied, copy } = useCopy()
  const hasHours = site.workingHours.length > 0

  return (
    <div className={cn('grid gap-5 lg:grid-cols-12', variant === 'full' && 'lg:gap-6')}>
      <Stagger className="grid gap-5 lg:col-span-5" stagger={0.1}>
        <StaggerItem className={card}>
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-gold/15 text-gold">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className={label}>Адреса</h3>
          </div>
          <address className="mt-5 font-display text-[1.75rem] font-medium not-italic leading-tight">{site.address.full}</address>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href={mapRouteUrl()} external variant="primary" size="sm" icon={<Navigation className="h-4 w-4" />}>
              Побудувати маршрут
            </Button>
            <Button
              onClick={() => copy(site.address.full)}
              variant="glass"
              size="sm"
              icon={copied ? <Check className="h-4 w-4 text-gold" /> : <Copy className="h-4 w-4" />}
              ariaLabel="Скопіювати адресу"
            >
              {copied ? 'Скопійовано' : 'Копіювати адресу'}
            </Button>
          </div>
          <span className="sr-only" role="status" aria-live="polite">
            {copied ? 'Адресу скопійовано в буфер обміну' : ''}
          </span>
        </StaggerItem>

        <StaggerItem className={card}>
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-gold/15 text-gold">
              <Phone className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className={label}>Телефон</h3>
          </div>
          <a
            href={site.phone.href}
            data-cursor="link"
            className="mt-5 block font-display text-[2.1rem] font-medium leading-none transition-colors hover:text-gold-light"
          >
            {site.phone.display}
          </a>
          <div className="mt-6">
            <Button href={site.phone.href} variant="primary" size="sm" icon={<Phone className="h-4 w-4" />}>
              Зателефонувати
            </Button>
          </div>
        </StaggerItem>

        <StaggerItem className={card}>
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-gold/15 text-gold">
              <Clock className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className={label}>Графік роботи</h3>
          </div>
          {hasHours ? (
            <dl className="mt-5 space-y-2">
              {site.workingHours.map((row) => (
                <div key={row.label} className="flex justify-between gap-4 border-b border-white/10 pb-2 text-sm">
                  <dt className="text-mist">{row.label}</dt>
                  <dd className="font-semibold">{row.value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="mt-5 text-sm leading-relaxed text-mist">
              Графік роботи буде додано найближчим часом. Актуальну інформацію можна уточнити за телефоном {site.phone.display}.
            </p>
          )}
        </StaggerItem>
      </Stagger>

      <Reveal className="lg:col-span-7" delay={0.15}>
        <div className={cn('map-dark relative h-full overflow-hidden rounded-3xl border border-white/10', variant === 'full' ? 'min-h-[26rem] lg:min-h-[36rem]' : 'min-h-[24rem]')}>
          <iframe
            title="Карта: розташування торгового дому «Фортеця», село Пилиповичі"
            src={mapEmbedUrl()}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
          <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/10" aria-hidden="true" />
        </div>
      </Reveal>
    </div>
  )
}
