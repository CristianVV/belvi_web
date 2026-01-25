import React from 'react'
import { Link } from 'react-router-dom'
import { cn } from '../../lib/utils'
import { ROUTES } from '../../lib/constants'

interface LogoProps {
  className?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  linkToHome?: boolean
}

const sizeStyles = {
  sm: 'h-6',
  md: 'h-8',
  lg: 'h-10',
  xl: 'h-14',
}

export function Logo({ className, size = 'md', linkToHome = true }: LogoProps) {
  const content = (
    <img
      src="/logo.png"
      alt="Belvi"
      className={cn(sizeStyles[size], 'w-auto', className)}
    />
  )

  if (linkToHome) {
    return (
      <Link to={ROUTES.home} className="hover:opacity-80 transition-opacity">
        {content}
      </Link>
    )
  }

  return content
}
