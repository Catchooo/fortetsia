import { Eyebrow } from '../ui/Eyebrow'
import { DirectionCard } from '../ui/DirectionCard'
import { Reveal } from '../ui/Reveal'
import { RevealText } from '../ui/RevealText'
import { directions } from '../../data/directions'

/** Bento-сітка з п'яти карток. Ресторан — розтягнута акцентна картка. */
const spans = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-12', 'lg:col-span-5', 'lg:col-span-7']

export function DirectionsSection() {
  return (
    <section id="directions" aria-labelledby="directions-title" className="section relative scroll-mt-16 bg-ink">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-40 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-gold/[0.07] blur-3xl" />
      <div className="container-x relative">
        <div className="mb-14 flex flex-col justify-between gap-8 lg:mb-20 lg:flex-row lg:items-end">
          <div>
            <Eyebrow>Напрямки діяльності</Eyebrow>
            <RevealText id="directions-title" text="П’ЯТЬ НАПРЯМКІВ — *ОДНА ФОРТЕЦЯ*" className="mt-6 max-w-3xl text-[clamp(2.4rem,5.6vw,5.2rem)] uppercase" />
          </div>
          <Reveal delay={0.15} className="max-w-sm">
            <p className="text-base leading-relaxed text-mist">Оберіть напрямок, щоб дізнатися більше про кожну частину торгового дому.</p>
          </Reveal>
        </div>

        <ul className="grid gap-5 lg:grid-cols-12 lg:gap-6">
          {directions.map((direction, i) => (
            <Reveal as="li" key={direction.slug} className={spans[i]} delay={(i % 2) * 0.1} y={50}>
              <DirectionCard direction={direction} featured={direction.slug === 'restaurant'} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
