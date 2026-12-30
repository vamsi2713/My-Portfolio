import type { ComponentPropsWithRef, ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '../../utils/cn'

type ButtonProps = ComponentPropsWithRef<'button'> & {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
  icon?: boolean
}

export function Button({ children, className, variant = 'primary', icon = false, type = 'button', ...props }: ButtonProps) {
  return (
    <button type={type} className={cn('button', `button--${variant}`, className)} {...props}>
      <span>{children}</span>
      {icon && <ArrowUpRight size={16} aria-hidden="true" />}
    </button>
  )
}


export function LinkButton({ variant = 'primary', className, ...props }: ComponentPropsWithRef<'a'> & { href: string; variant?: ButtonProps['variant'] }) {
  return <a className={cn('button', `button--${variant}`, className)} {...props} />
}
