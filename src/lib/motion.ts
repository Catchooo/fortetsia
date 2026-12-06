/** Спільна крива «expo out» — дає дорогий, плавний рух. */
export const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

/** Налаштування viewport для scroll-reveal: спрацьовує один раз, трохи раніше краю екрана. */
export const VIEWPORT = { once: true, margin: '0px 0px -12% 0px' } as const
