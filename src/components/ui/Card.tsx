import React from 'react'
import { cn } from '../../lib/utils'

type CardVariant = 'glass' | 'solid' | 'outline'

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant
  hover?: boolean
  children: React.ReactNode
}

const variantStyles: Record<CardVariant, string> = {
  glass: 'liquid-glass',
  solid: 'bg-belvi-charcoal border border-white/5',
  outline: 'border border-white/10 bg-transparent',
}

export function Card({
  variant = 'glass',
  hover = false,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'rounded-[2.5rem] p-8',
        variantStyles[variant],
        hover && 'hover:bg-white/[0.06] transition-all duration-300',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
