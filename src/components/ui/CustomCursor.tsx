import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { useFinePointer } from '../../hooks/useMediaQuery'

/**
 * Ненав'язливий кастомний курсор: тонке кільце та крапка поверх системного курсора.
 * Росте над інтерактивними елементами. Лише на великих екранах з мишкою.
 */
export function CustomCursor() {
  const fine = useFinePointer()
  const reduce = useReducedMotion()
  const wide = typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches
  const enabled = fine && !reduce && wide

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 260, damping: 28, mass: 0.5 })
  const ringY = useSpring(y, { stiffness: 260, damping: 28, mass: 0.5 })
  const [hover, setHover] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!enabled) return
    const onMove = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
      const target = e.target as Element | null
      setHover(Boolean(target?.closest('a, button, [role="button"], [data-cursor]')))
    }
    const onLeave = () => setVisible(false)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[95]">
      <motion.div
        className="absolute left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold"
        style={{ x, y, opacity: visible ? 1 : 0 }}
      />
      <motion.div
        className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/60"
        style={{ x: ringX, y: ringY, opacity: visible ? 1 : 0 }}
        animate={{ width: hover ? 56 : 34, height: hover ? 56 : 34, backgroundColor: hover ? 'rgba(214,179,106,0.12)' : 'rgba(214,179,106,0)' }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  )
}
