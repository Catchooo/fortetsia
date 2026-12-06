import { About } from '../components/sections/About'
import { ContactSection } from '../components/sections/ContactSection'
import { DirectionsSection } from '../components/sections/DirectionsSection'
import { GalleryPreview } from '../components/sections/GalleryPreview'
import { Hero } from '../components/sections/Hero'
import { Seo } from '../components/ui/Seo'

export default function Home() {
  return (
    <>
      <Seo
        description="Торговий дім «Фортеця» у селі Пилиповичі, Київська область: супермаркет, будівельно-господарський маркет, ресторан, готель, пекарня та кондитерський цех."
        path="/"
      />
      <Hero />
      <About />
      <DirectionsSection />
      <GalleryPreview />
      <ContactSection />
    </>
  )
}
