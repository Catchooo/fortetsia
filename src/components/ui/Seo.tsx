import { useEffect } from 'react'
import { absoluteUrl, site } from '../../data/site'

interface SeoProps {
  title?: string
  description: string
  /** Шлях до OG-зображення відносно кореня сайту. */
  image?: string
  path?: string
  noindex?: boolean
}

function setMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

/** Оновлює title, description, canonical та Open Graph під кожну сторінку. */
export function Seo({ title, description, image = '/og-image.jpg', path, noindex }: SeoProps) {
  useEffect(() => {
    const fullTitle = title ? `${title} — ${site.shortName}` : `${site.shortName} — торговий дім у Пилиповичах`
    document.title = fullTitle

    setMeta('meta[name="description"]', 'name', 'description', description)
    setMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle)
    setMeta('meta[property="og:description"]', 'property', 'og:description', description)
    setMeta('meta[property="og:image"]', 'property', 'og:image', absoluteUrl(image))
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle)
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description)
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', absoluteUrl(image))
    setMeta('meta[name="robots"]', 'name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow')

    const currentPath = path ?? window.location.pathname
    setMeta('meta[property="og:url"]', 'property', 'og:url', absoluteUrl(currentPath))

    if (site.url) {
      let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
      if (!link) {
        link = document.createElement('link')
        link.rel = 'canonical'
        document.head.appendChild(link)
      }
      link.href = absoluteUrl(currentPath)
    }
  }, [title, description, image, path, noindex])

  return null
}
