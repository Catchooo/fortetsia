import { PageHero } from '../components/layout/PageHero'
import { ContactBlock } from '../components/ui/ContactBlock'
import { Seo } from '../components/ui/Seo'
import { site } from '../data/site'

export default function ContactsPage() {
  return (
    <>
      <Seo
        title="Контакти"
        description={`Контакти торгового дому «Фортеця»: ${site.address.full}. Телефон ${site.phone.display}.`}
        path="/contacts"
      />
      <PageHero eyebrow="Контакти" title="ЯК НАС *ЗНАЙТИ*" text={site.address.full} />
      <section aria-label="Адреса, телефон та карта" className="pb-28">
        <div className="container-x">
          <ContactBlock variant="full" />
        </div>
      </section>
    </>
  )
}
