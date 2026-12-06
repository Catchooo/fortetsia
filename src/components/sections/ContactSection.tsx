import { Eyebrow } from '../ui/Eyebrow'
import { ContactBlock } from '../ui/ContactBlock'
import { RevealText } from '../ui/RevealText'

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section relative scroll-mt-16 bg-ink">
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-gold/[0.07] blur-3xl" />
      <div className="container-x relative">
        <div className="mb-14">
          <Eyebrow>Контакти</Eyebrow>
          <RevealText id="contact-title" text="ЯК НАС *ЗНАЙТИ*" className="mt-6 text-[clamp(2.4rem,5.6vw,5.2rem)] uppercase" />
        </div>
        <ContactBlock variant="compact" />
      </div>
    </section>
  )
}
