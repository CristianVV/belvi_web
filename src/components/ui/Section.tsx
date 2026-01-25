import React from 'react'
import { cn } from '../../lib/utils'
import { Container } from './Container'

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode
  padding?: 'sm' | 'md' | 'lg' | 'xl'
  container?: boolean
  containerSize?: 'sm' | 'md' | 'lg' | 'xl'
}

const paddingStyles = {
  sm: 'py-12 md:py-16',
  md: 'py-16 md:py-24',
  lg: 'py-24 md:py-32',
  xl: 'py-32 md:py-48',
}

export function Section({
  children,
  padding = 'lg',
  container = true,
  containerSize = 'lg',
  className,
  ...props
}: SectionProps) {
  return (
    <section className={cn(paddingStyles[padding], className)} {...props}>
      {container ? <Container size={containerSize}>{children}</Container> : children}
    </section>
  )
}
