/** Запасний екран, поки підвантажується код сторінки. */
export function PageLoader() {
  return (
    <div role="status" aria-live="polite" className="grid min-h-[70vh] place-items-center">
      <span className="sr-only">Завантаження…</span>
      <div className="h-px w-40 animate-pulse bg-gold/70" />
    </div>
  )
}
