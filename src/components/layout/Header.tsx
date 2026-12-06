import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { MapPin, Phone } from 'lucide-react'
import { Logo } from '../ui/Logo'
import { Button } from '../ui/Button'
import { nav, site } from '../../data/site'
import { directions } from '../../data/directions'
import { useScrolled } from '../../hooks/useScrolled'
import { useActiveNav } from '../../hooks/useActiveNav'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { cn } from '../../lib/cn'
import { EASE } from '../../lib/motion'

export function Header() {
  const [open, setOpen] = useState(false)
  const scrolled = useScrolled(24)
  const active = useActiveNav()
  const { pathname, hash } = useLocation()

  useLockBodyScroll(open)

  useEffect(() => {
    setOpen(false)
  }, [pathname, hash])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const solid = scrolled || open

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,padding,backdrop-filter] duration-500',
          solid
            ? 'glass-dark border-white/10 py-3 shadow-[0_10px_40px_-20px_rgb(0_0_0/0.8)]'
            : 'border-transparent bg-transparent py-5',
        )}
      >
        <div className="container-x flex items-center justify-between gap-6">
          <Logo onClick={() => setOpen(false)} />

          <nav aria-label="Основна навігація" className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.key}
                to={item.to}
                aria-current={active === item.key ? 'page' : undefined}
                data-cursor="link"
                className={cn(
                  'relative px-4 py-2 text-[0.82rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-300',
                  active === item.key ? 'text-gold' : 'text-white/75 hover:text-white',
                )}
              >
                {item.label}
                {active === item.key && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute inset-x-4 -bottom-0.5 h-px bg-gold shadow-[0_0_12px_2px_rgb(214_179_106/0.7)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Button to="/contacts" size="sm" variant="primary" className="hidden sm:inline-flex" icon={<MapPin className="h-4 w-4" />}>
              Знайти нас
            </Button>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Закрити меню' : 'Відкрити меню'}
              className="glass relative grid h-11 w-11 place-items-center rounded-full lg:hidden"
            >
              <span className="relative block h-3 w-5">
                <motion.span
                  className="absolute left-0 top-0 block h-px w-5 bg-white"
                  animate={open ? { y: 6, rotate: 45 } : { y: 0, rotate: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                />
                <motion.span
                  className="absolute left-0 top-[11px] block h-px w-5 bg-white"
                  animate={open ? { y: -5, rotate: -45 } : { y: 0, rotate: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Мобільне меню — поза <header>, бо backdrop-filter створює власний containing block */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Меню"
            className="fixed inset-0 z-40 overflow-y-auto bg-ink/95 backdrop-blur-2xl lg:hidden"
            initial={{ clipPath: 'circle(0% at calc(100% - 2.75rem) 2.75rem)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 2.75rem) 2.75rem)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 2.75rem) 2.75rem)' }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div className="pointer-events-none absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-gold/10 blur-3xl" aria-hidden="true" />
            <div className="container-x flex min-h-full flex-col justify-between pb-10 pt-28">
              <motion.ul
                className="space-y-1"
                initial="hidden"
                animate="show"
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.25 } } }}
              >
                {nav.map((item, i) => (
                  <motion.li
                    key={item.key}
                    variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }}
                  >
                    <Link
                      to={item.to}
                      onClick={() => setOpen(false)}
                      className={cn(
                        'flex items-baseline gap-4 py-2 font-display text-5xl font-medium uppercase tracking-wide',
                        active === item.key ? 'text-gold' : 'text-white',
                      )}
                    >
                      <span className="font-sans text-xs tracking-widest text-gold/70">{String(i + 1).padStart(2, '0')}</span>
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </motion.ul>

              <motion.div
                className="mt-10 space-y-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.7, ease: EASE }}
              >
                <ul className="flex flex-wrap gap-2" aria-label="Напрямки">
                  {directions.map((d) => (
                    <li key={d.slug}>
                      <Link
                        to={`/directions/${d.slug}`}
                        onClick={() => setOpen(false)}
                        className="glass inline-block rounded-full px-4 py-2 text-xs font-medium text-white/80"
                      >
                        {d.name}
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-3">
                  <Button href={site.phone.href} variant="primary" icon={<Phone className="h-4 w-4" />}>
                    {site.phone.display}
                  </Button>
                  <Button to="/contacts" variant="glass" icon={<MapPin className="h-4 w-4" />} className="sm:hidden">
                    Знайти нас
                  </Button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
