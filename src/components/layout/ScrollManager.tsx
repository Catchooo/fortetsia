import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { useReducedMotion } from 'motion/react'

/**
 * Керує прокруткою при навігації:
 *  • перехід на нову сторінку — нагору (без різкого «стрибка» під час анімації виходу);
 *  • посилання з #якорем — плавно до секції;
 *  • клік по «Головна», коли вже на ній, — плавно нагору.
 */
export function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const previousPath = useRef<string | null>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const pathChanged = previousPath.current !== null && previousPath.current !== pathname
    const firstLoad = previousPath.current === null
    previousPath.current = pathname
    const behavior: ScrollBehavior = reduce ? 'auto' : 'smooth'

    if (hash) {
      // Якщо щойно змінилась сторінка — чекаємо завершення анімації переходу й завантаження чанка.
      const delay = pathChanged || firstLoad ? 700 : 0
      const timer = window.setTimeout(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior, block: 'start' })
      }, delay)
      return () => window.clearTimeout(timer)
    }

    if (pathChanged) {
      // Старий контент ще на екрані (exit-анімація) — скролимо миттєво після її завершення.
      const timer = window.setTimeout(() => window.scrollTo({ top: 0, behavior: 'auto' }), 420)
      return () => window.clearTimeout(timer)
    }
    if (!firstLoad) window.scrollTo({ top: 0, behavior })
    return undefined
  }, [pathname, hash, key, reduce])

  return null
}
