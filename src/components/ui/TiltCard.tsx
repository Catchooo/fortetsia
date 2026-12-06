import type { ReactNode } from 'react'
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { useFinePointer } from '../../hooks/useMediaQuery'
import { cn } from '../../lib/cn'

interface TiltCardProps {
  children: ReactNode
  className?: string
  /** Максимальний кут нахилу, градусів. */
  max?: number
}

/**
 * Картка з 3D-нахилом за курсором та світловим «прожектором».
 * Лише для пристроїв з мишкою; при prefers-reduced-motion ефект вимкнений.
 */
export function TiltCard({ children, className, max = 6 }: TiltCardProps) {
  const fine = useFinePointer()
  const reduce = useReducedMotion()
  const enabled = fine && !reduce

  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const rotateX = useSpring(useTransform(my, [0, 1], [max, -max]), { stiffness: 160, damping: 18, mass: 0.6 })
  const rotateY = useSpring(useTransform(mx, [0, 1], [-max, max]), { stiffness: 160, damping: 18, mass: 0.6 })
  const gx = useTransform(mx, (v) => `${v * 100}%`)
  const gy = useTransform(my, (v) => `${v * 100}%`)
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${gx} ${gy}, rgba(236, 210, 154, 0.2), transparent 45%)`

  return (
    <motion.div
      className={cn('group relative [transform-style:preserve-3d]', className)}
      style={enabled ? { rotateX, rotateY, transformPerspective: 1000 } : undefined}
      onPointerMove={
        enabled
          ? (e) => {
              const rect = e.currentTarget.getBoundingClientRect()
              mx.set((e.clientX - rect.left) / rect.width)
              my.set((e.clientY - rect.top) / rect.height)
            }
          : undefined
      }
      onPointerLeave={
        enabled
          ? () => {
              mx.set(0.5)
              my.set(0.5)
            }
          : undefined
      }
    >
      {children}
      {enabled && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: spotlight }}
        />
      )}
    </motion.div>
  )
}
