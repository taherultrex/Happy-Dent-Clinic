import type { ComponentProps, ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'outline' | 'gold'
type Size = 'md' | 'lg'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-primary/40 disabled:pointer-events-none disabled:opacity-60 [&_svg]:shrink-0'

const variants: Record<Variant, string> = {
  primary:
    'bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:bg-primary/90 hover:-translate-y-0.5',
  outline:
    'border border-primary/25 bg-background text-primary hover:bg-primary/5 hover:-translate-y-0.5',
  gold: 'bg-gold text-gold-foreground shadow-lg shadow-gold/25 hover:bg-gold/90 hover:-translate-y-0.5',
}

const sizes: Record<Size, string> = {
  md: 'h-11 px-5 text-sm',
  lg: 'h-13 px-7 text-base [&_svg]:h-5 [&_svg]:w-5',
}

function classes(variant: Variant, size: Size, className?: string) {
  return cn(base, variants[variant], sizes[size], className)
}

export function CtaLink({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ComponentProps<'a'> & { variant?: Variant; size?: Size }) {
  return (
    <a className={classes(variant, size, className)} {...props}>
      {children}
    </a>
  )
}

export function CtaButton({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ComponentProps<'button'> & {
  variant?: Variant
  size?: Size
  children: ReactNode
}) {
  return (
    <button className={classes(variant, size, className)} {...props}>
      {children}
    </button>
  )
}
