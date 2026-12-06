import { motion } from 'motion/react'
import { Home, Compass } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Seo } from '../components/ui/Seo'
import { EASE } from '../lib/motion'

export default function NotFound() {
  return (
    <>
      <Seo title="Сторінку не знайдено" description="Такої сторінки не існує. Поверніться на головну сторінку торгового дому «Фортеця»." noindex />
      <section className="relative grid min-h-[100svh] place-items-center overflow-hidden px-5 py-32 text-center">
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 animate-float rounded-full bg-gold/15 blur-3xl" />
        <div className="relative">
          <motion.p
            aria-hidden="true"
            className="text-outline font-display text-[clamp(8rem,28vw,22rem)] font-semibold leading-none"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, ease: EASE }}
          >
            404
          </motion.p>
          <motion.div
            className="-mt-4 sm:-mt-10"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.4 }}
          >
            <h1 className="font-display text-[clamp(2rem,5vw,3.6rem)] font-medium uppercase">Сторінку не знайдено</h1>
            <p className="mx-auto mt-4 max-w-md text-mist">Можливо, посилання застаріло або містить помилку. Поверніться на головну чи оберіть напрямок.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button to="/" size="lg" icon={<Home className="h-4 w-4" />}>
                На головну
              </Button>
              <Button to="/#directions" size="lg" variant="glass" icon={<Compass className="h-4 w-4" />}>
                Напрямки
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
