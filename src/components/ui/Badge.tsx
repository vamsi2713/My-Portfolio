import type { ReactNode } from 'react'
import { cn } from '../../utils/cn'

export function Badge({ children, accent = false }: { children: ReactNode; accent?: boolean }) {
  return <span className={cn('badge', accent && 'badge--accent')}>{children}</span>
}
