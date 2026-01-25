import React from 'react'
import { cn } from '../../lib/utils'

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

const sizeStyles = {
  sm: 'max-w-3xl',
  md: 'max-w-5xl',
  lg: 'max-w-7xl',
  xl: 'max-w-[90rem]',
}

export function Container({ children, size = 'lg', className, ...props }: ContainerProps) {
  return (
    <div className={cn('mx-auto px-6', sizeStyles[size], className)} {...props}>
      {children}
    </div>
  )
}
