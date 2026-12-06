import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { cn } from '../../lib/cn'
import type { Photo } from '../../data/types'

/** Відстежує завантаження <img>, включно з випадком, коли файл уже в кеші. */
function useImageLoaded() {
  const ref = useRef<HTMLImageElement>(null)
  const [loaded, setLoaded] = useState(false)
  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth > 0) setLoaded(true)
  }, [])
  return { ref, loaded, onLoad: () => setLoaded(true) }
}

/** Позначка «тимчасове фото» — лише в режимі розробки (npm run dev). */
function PlaceholderBadge({ photo }: { photo: Photo }) {
  if (!import.meta.env.DEV || !photo.placeholder) return null
  return (
    <span className="pointer-events-none absolute left-3 top-3 z-20 max-w-[85%] rounded-full bg-black/70 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-wider text-gold backdrop-blur">
      Замінити фото · {photo.slot}
    </span>
  )
}

interface SmartImageProps {
  photo: Photo
  className?: string
  imgClassName?: string
  priority?: boolean
  sizes?: string
}

/** Зображення з lazy loading, плавною появою та резервуванням місця (без стрибків макета). */
export function SmartImage({ photo, className, imgClassName, priority = false, sizes }: SmartImageProps) {
  const { ref, loaded, onLoad } = useImageLoaded()
  return (
    <div className={cn('relative overflow-hidden bg-ink-3', className)}>
      <img
        ref={ref}
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        sizes={sizes}
        onLoad={onLoad}
        className={cn('h-full w-full object-cover transition-opacity duration-1000', loaded ? 'opacity-100' : 'opacity-0', imgClassName)}
      />
      <PlaceholderBadge photo={photo} />
    </div>
  )
}

interface ParallaxImageProps {
  photo: Photo
  className?: string
  imgClassName?: string
  /** Амплітуда зсуву у відсотках (макс. ~9, бо зображення збільшене на 20%). */
  amount?: number
  priority?: boolean
}

/** Зображення з легким паралаксом при прокручуванні. */
export function ParallaxImage({ photo, className, imgClassName, amount = 8, priority = false }: ParallaxImageProps) {
  const wrapper = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { ref, loaded, onLoad } = useImageLoaded()
  const { scrollYProgress } = useScroll({ target: wrapper, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`])

  return (
    <div ref={wrapper} className={cn('relative overflow-hidden bg-ink-3', className)}>
      <motion.img
        ref={ref}
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={onLoad}
        style={reduce ? undefined : { y, scale: 1.2 }}
        className={cn('h-full w-full object-cover transition-opacity duration-1000', loaded ? 'opacity-100' : 'opacity-0', imgClassName)}
      />
      <PlaceholderBadge photo={photo} />
    </div>
  )
}
