import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { Logo } from '../ui/Logo'
import { Button } from '../ui/Button'
import { cn } from '../../lib/utils'
import { NAV_ITEMS, ROUTES } from '../../lib/constants'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [location])

  return (
    <>
      <nav
        className={cn(
          'fixed top-0 w-full z-[100] transition-all duration-500',
          scrolled ? 'py-4' : 'py-6'
        )}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div
            className={cn(
              'liquid-glass rounded-full px-6 py-3 flex justify-between items-center transition-all',
              scrolled ? 'shadow-xl' : 'border-transparent bg-transparent'
            )}
          >
            <Logo />

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className={cn(
                    'text-xs font-semibold uppercase tracking-widest transition-colors',
                    location.pathname === item.href
                      ? 'text-belvi-peach'
                      : 'text-white/60 hover:text-white'
                  )}
                >
                  {item.label}
                </Link>
              ))}
              <Link to={ROUTES.contact}>
                <Button size="sm">Conversemos</Button>
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button
              className="md:hidden text-white p-2"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          'fixed inset-0 z-[90] md:hidden transition-all duration-500',
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        )}
      >
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-xl"
          onClick={() => setIsOpen(false)}
        />
        <div
          className={cn(
            'absolute top-0 left-0 w-full bg-belvi-dark border-b border-white/5 pt-32 pb-12 px-8 transition-transform duration-500',
            isOpen ? 'translate-y-0' : '-translate-y-full'
          )}
        >
          <div className="flex flex-col gap-8">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={cn(
                  'text-3xl font-display font-bold',
                  location.pathname === item.href ? 'text-belvi-peach' : 'text-white'
                )}
              >
                {item.label}
              </Link>
            ))}
            <Link to={ROUTES.contact}>
              <button className="w-full bg-belvi-peach text-black py-4 rounded-2xl font-bold text-lg">
                Contactar ahora
              </button>
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
