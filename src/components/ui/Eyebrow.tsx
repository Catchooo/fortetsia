import type { ReactNode } from 'react'
import { Reveal } from './Reveal'
import { cn } from '../../lib/cn'

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <Reveal className={className} y={14}>
      <span className={cn('eyebrow')}>{children}</span>
    </Reveal>
  )
}
