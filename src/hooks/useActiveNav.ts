import { useLocation } from 'react-router-dom'
import type { NavItem } from '../data/types'
import { useScrollSpy } from './useScrollSpy'

const HOME_SECTIONS: Record<string, NavItem['key']> = {
  hero: 'home',
  about: 'about',
  directions: 'directions',
  'gallery-preview': 'gallery',
  contact: 'contacts',
}
const HOME_IDS = Object.keys(HOME_SECTIONS)

/** Визначає активний пункт навігації за маршрутом і (на головній) за секцією у видимій зоні. */
export function useActiveNav(): NavItem['key'] | null {
  const { pathname, key } = useLocation()
  const onHome = pathname === '/'
  const spy = useScrollSpy(onHome ? HOME_IDS : [], `${pathname}:${key}`)

  if (onHome) return spy ? HOME_SECTIONS[spy] ?? 'home' : 'home'
  if (pathname.startsWith('/directions')) return 'directions'
  if (pathname.startsWith('/gallery')) return 'gallery'
  if (pathname.startsWith('/contacts')) return 'contacts'
  return null
}
