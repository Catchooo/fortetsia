import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, type Variants } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { EASE } from '../../lib/motion'
import type { Photo } from '../../data/types'

interface LightboxProps {
  photos: Photo[]
  /** Індекс відкритого фото або null, якщо лайтбокс закритий. */
  index: number | null
  onClose: () => void
  onChange: (index: number) => void
}

const slide: Variants = {
  enter: (dir: number) => ({ x: dir * 90, opacity: 0, scale: 0.98 }),
  center: { x: 0, opacity: 1, scale: 1 },
  exit: (dir: number) => ({ x: dir * -90, opacity: 0, scale: 0.98 }),
}

/** Повноекранний перегляд: стрілки, клавіатура, свайп, закриття по Esc, пастка фокусу. */
export function Lightbox({ photos, index, onClose, onChange }: LightboxProps) {
  const open = index !== null
  const [direction, setDirection] = useState(1)
  const root = useRef<HTMLDivElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const returnFocus = useRef<HTMLElement | null>(null)

  useLockBodyScroll(open)

  const go = useCallback(
    (step: number) => {
      if (index === null) return
      setDirection(step)
      onChange((index + step + photos.length) % photos.length)
    },
    [index, onChange, photos.length],
  )

  // Фокус: на кнопку закриття при відкритті, назад — при закритті.
  useEffect(() => {
    if (!open) return
    returnFocus.current = document.activeElement as HTMLElement | null
    closeButton.current?.focus()
    return () => returnFocus.current?.focus?.()
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
      else if (e.key === 'Tab' && root.current) {
        const focusable = root.current.querySelectorAll<HTMLElement>('button:not([disabled])')
        if (focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, go, onClose])

  // Попереднє завантаження сусідніх фото.
  useEffect(() => {
    if (index === null) return
    ;[1, -1].forEach((step) => {
      const photo = photos[(index + step + photos.length) % photos.length]
      if (photo) new Image().src = photo.src
    })
  }, [index, photos])

  if (typeof document === 'undefined') return null
  const photo = index !== null ? photos[index] : null

  return createPortal(
    <AnimatePresence>
      {open && photo && (
        <motion.div
          ref={root}
          role="dialog"
          aria-modal="true"
          aria-label="Перегляд фотографій"
          className="fixed inset-0 z-[120] flex flex-col bg-ink/95 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
          onClick={onClose}
        >
          <div className="flex items-center justify-between px-5 py-4 sm:px-8" onClick={(e) => e.stopPropagation()}>
            <p className="text-sm tabular-nums tracking-widest text-mist" aria-live="polite">
              {String((index ?? 0) + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
            </p>
            <button
              ref={closeButton}
              type="button"
              onClick={onClose}
              aria-label="Закрити перегляд"
              className="glass grid h-11 w-11 place-items-center rounded-full transition-colors hover:border-gold/60 hover:text-gold"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.figure
                key={photo.src + index}
                custom={direction}
                variants={slide}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: EASE }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -80) go(1)
                  else if (info.offset.x > 80) go(-1)
                }}
                onClick={(e) => e.stopPropagation()}
                className="flex max-h-full max-w-full cursor-grab flex-col items-center active:cursor-grabbing"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  draggable={false}
                  className="max-h-[72vh] max-w-full rounded-2xl object-contain shadow-[0_30px_100px_-20px_rgb(0_0_0/0.8)]"
                />
                <figcaption className="mt-4 max-w-xl text-center text-sm text-mist">{photo.alt}</figcaption>
              </motion.figure>
            </AnimatePresence>

            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    go(-1)
                  }}
                  aria-label="Попереднє фото"
                  className="glass absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full transition-colors hover:border-gold/60 hover:text-gold sm:left-6"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    go(1)
                  }}
                  aria-label="Наступне фото"
                  className="glass absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full transition-colors hover:border-gold/60 hover:text-gold sm:right-6"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}
          </div>
          <div className="h-6 sm:h-10" />
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
