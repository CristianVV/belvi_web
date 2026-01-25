import React from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, Sparkles } from 'lucide-react'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { BelviaTerminal } from '../features/BelviaTerminal'
import { ROUTES } from '../../lib/constants'

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden nebula-hero">
      <Container className="w-full grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <div className="text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] text-[9px] font-bold uppercase tracking-[0.2em] text-belvi-peach mb-8">
            <Sparkles size={12} /> Software · IA · Growth
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-[0.9] text-white tracking-tighter mb-8">
            Construimos.
            <br />
            Automatizamos.
            <br />
            <span className="glow-text">Escalamos.</span>
          </h1>

          <p className="text-base md:text-lg text-white/70 max-w-lg leading-relaxed mb-10 mx-auto lg:mx-0">
            Productos digitales, agentes de IA y estrategias de crecimiento para{' '}
            <span className="text-white font-medium">belleza, salud y life sciences</span>.
            Un equipo que construye el software y lo llena de usuarios.
          </p>

          <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
            <Link to={ROUTES.contact}>
              <Button size="lg">Hablemos de Vuestro Proyecto</Button>
            </Link>
            <Link to={ROUTES.services}>
              <Button variant="secondary" size="lg">
                Ver Servicios
              </Button>
            </Link>
          </div>
        </div>

        <div className="hidden lg:flex justify-end relative">
          <div className="absolute -inset-20 bg-belvi-peach/10 blur-[120px] rounded-full" />
          <BelviaTerminal />
        </div>
      </Container>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/20 animate-bounce">
        <ChevronDown size={32} />
      </div>
    </section>
  )
}
