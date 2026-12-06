import { useEffect, useState } from 'react'

/**
 * Повертає id секції, що зараз перетинає середину екрана.
 * Якщо секцій ще немає в DOM (йде анімація переходу між сторінками) — пробує ще раз.
 */
export function useScrollSpy(ids: string[], resetKey: string): string | null {
  const [active, setActive] = useState<string | null>(null)
  const joined = ids.join('|')

  useEffect(() => {
    if (ids.length === 0) {
      setActive(null)
      return
    }

    let observer: IntersectionObserver | null = null
    let retry: number | undefined
    let attempts = 0

    const attach = () => {
      const elements = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null)
      if (elements.length < ids.length && attempts < 6) {
        attempts += 1
        retry = window.setTimeout(attach, 350)
      }
      if (elements.length === 0) return
      observer?.disconnect()
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) setActive(entry.target.id)
          }
        },
        { rootMargin: '-45% 0px -50% 0px' },
      )
      elements.forEach((el) => observer?.observe(el))
    }

    setActive(ids[0] ?? null)
    attach()

    return () => {
      window.clearTimeout(retry)
      observer?.disconnect()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [joined, resetKey])

  return active
}
