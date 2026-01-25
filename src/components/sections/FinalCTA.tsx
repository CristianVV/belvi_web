import React from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../ui/Button'
import { ROUTES } from '../../lib/constants'

export function FinalCTA() {
  return (
    <section className="py-32 md:py-48 lg:py-60 relative text-center overflow-hidden rocket-formula">
      <div className="max-w-3xl mx-auto px-6 relative z-10">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white tracking-tighter mb-6 leading-[0.95]">
          Construimos y Escalamos
          <br />
          Vuestro Próximo{' '}
          <span className="text-belvi-peach">Éxito Digital</span>
        </h2>

        <p className="text-white/60 mb-8 max-w-xl mx-auto leading-relaxed text-lg">
          Desde el primer sprint hasta las primeras 1.000 conversiones.
          Software, IA y growth bajo un mismo equipo.
        </p>

        <div className="mb-12">
          <Link to={ROUTES.contact}>
            <Button size="lg" className="shadow-2xl">
              Empecemos a Construir
            </Button>
          </Link>
        </div>

        <div className="liquid-glass inline-block px-6 py-4 rounded-2xl">
          <p className="text-white/60 text-sm mb-2">Proceso sencillo</p>
          <p className="text-white text-sm max-w-md">
            Llamada de 30 min → Propuesta en 48h → Kick-off en 1 semana.{' '}
            <span className="text-belvi-peach">Sin compromiso.</span>
          </p>
        </div>
      </div>
    </section>
  )
}
