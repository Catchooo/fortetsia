export type ClassValue = string | false | null | undefined

/** Мінімальний аналог clsx — склеює лише «правдиві» класи. */
export function cn(...values: ClassValue[]): string {
  return values.filter(Boolean).join(' ')
}
