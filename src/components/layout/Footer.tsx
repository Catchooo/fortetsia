import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin, Phone } from 'lucide-react'
import { Logo } from '../ui/Logo'
import { Reveal } from '../ui/Reveal'
import { directions } from '../../data/directions'
import { nav, site } from '../../data/site'

const linkClass = 'inline-flex items-center gap-1 text-sm text-mist transition-colors duration-300 hover:text-gold-light'

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink-2" aria-labelledby="footer-title">
      {/* Великий декоративний напис */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[0.18em] left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-display text-[clamp(5rem,23vw,20rem)] font-semibold leading-none tracking-[0.04em] text-white/[0.035]"
      >
        ФОРТЕЦЯ
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/4 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />

      <div className="container-x relative pb-10 pt-20">
        <h2 id="footer-title" className="sr-only">
          Підвал сайту
        </h2>
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Logo />
            <p className="mt-6 max-w-md text-[0.95rem] leading-relaxed text-mist">{site.about.text}</p>
            <a
              href={site.phone.href}
              className="mt-8 inline-flex items-center gap-3 font-display text-3xl font-medium text-white transition-colors hover:text-gold-light"
              data-cursor="link"
            >
              <Phone className="h-5 w-5 text-gold" aria-hidden="true" />
              {site.phone.display}
            </a>
          </Reveal>

          <Reveal className="lg:col-span-2" delay={0.1}>
            <h3 className="mb-5 font-sans text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-gold">Навігація</h3>
            <ul className="space-y-3">
              {nav.map((item) => (
                <li key={item.key}>
                  <Link to={item.to} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="lg:col-span-3" delay={0.18}>
            <h3 className="mb-5 font-sans text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-gold">Напрямки</h3>
            <ul className="space-y-3">
              {directions.map((d) => (
                <li key={d.slug}>
                  <Link to={`/directions/${d.slug}`} className={linkClass}>
                    {d.name}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="lg:col-span-2" delay={0.26}>
            <h3 className="mb-5 font-sans text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-gold">Контакти</h3>
            <address className="not-italic">
              <p className="flex gap-2 text-sm leading-relaxed text-mist">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                {site.address.full}
              </p>
            </address>
            <Link to="/contacts" className="mt-4 inline-flex items-center gap-1 text-sm text-white transition-colors duration-300 hover:text-gold-light">
              Як нас знайти <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            {site.social.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Соціальні мережі">
                {site.social.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="glass rounded-full px-3 py-1.5 text-xs hover:text-gold-light">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
        </div>

        <div className="hairline mt-16" />
        <div className="mt-6 flex flex-col justify-between gap-3 text-xs text-mist/70 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.fullName}. Усі права захищено.</p>
          <p>с. Пилиповичі, Бучанський район, Київська область</p>
        </div>
      </div>
    </footer>
  )
}
