import type { HTMLAttributes } from 'react'
import { cn } from '../../utils/cn'

export function Surface({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('surface', className)} {...props} />
}
