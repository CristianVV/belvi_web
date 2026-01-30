/**
 * @fileoverview Final CTA Section Component
 * @description Bottom-of-page call-to-action section with inspiring cosmic imagery,
 * designed to drive conversions with a clear next step.
 * 
 * @visual Background: Robot-human handshake with lightning (cta-connection.png)
 * @visual Effect: Dark gradient overlay, glassmorphism process card
 * @visual Accent: Peach colored key phrases
 */

import React from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../ui/Button'
import { ROUTES } from '../../lib/constants'

/**
 * FinalCTA Section - Conversion-focused closing section
 * 
 * @description Final call-to-action with:
 * - Inspiring headline about digital success
 * - Brief value proposition summary
 * - Primary CTA button
 * - Glassmorphism card showing simple 3-step process
 * 
 * Background features robot-human connection imagery symbolizing
 * the partnership between technology and human expertise.
 * 
 * @returns Final CTA section with hero imagery and conversion elements
 */
export function FinalCTA() {
  return (
    <section 
      className="py-32 md:py-48 lg:py-60 relative text-center overflow-hidden rocket-formula"
      aria-label="Llamada a la acción"
    >
      {/* Content Container */}
      <div className="max-w-3xl mx-auto px-6 relative z-10">
        {/* Main Headline */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white tracking-tighter mb-6 leading-[0.95]">
          Construimos y Escalamos
          <br />
          Vuestro Próximo{' '}
          <span className="text-belvi-peach">Éxito Digital</span>
        </h2>

        {/* Value Proposition */}
        <p className="text-white/60 mb-8 max-w-xl mx-auto leading-relaxed text-lg">
          Desde el primer sprint hasta las primeras 1.000 conversiones.
          Software, IA y growth bajo un mismo equipo.
        </p>

        {/* Primary CTA */}
        <div className="mb-12">
          <Link to={ROUTES.contact}>
            <Button 
              size="lg" 
              className="shadow-2xl shadow-white/10 hover:shadow-belvi-peach/20"
            >
              Empecemos a Construir
            </Button>
          </Link>
        </div>

        {/* Process Card - Glassmorphism */}
        <div className="liquid-glass inline-block px-6 py-4 rounded-2xl">
          <p className="text-white/60 text-sm mb-2">Proceso sencillo</p>
          <p className="text-white text-sm max-w-md">
            Llamada de 30 min → Propuesta en 48h → Kick-off en 1 semana.{' '}
            <span className="text-belvi-peach font-medium">Sin compromiso.</span>
          </p>
        </div>
      </div>
    </section>
  )
}
