import React from 'react'
import { Section } from '../ui/Section'
import { Card } from '../ui/Card'

const painPoints = [
  {
    pain: 'Invertís en anuncios, pero los leads se enfrían antes de que podáis llamarles.',
    thought: 'Otra vez el mismo problema: 50 formularios, 3 citas.',
  },
  {
    pain: 'Vuestro equipo pierde horas respondiendo las mismas preguntas. Precio. Horarios. Dirección. Repetir.',
    thought: 'No puedo escalar si mi recepcionista es el cuello de botella.',
  },
  {
    pain: 'Las agencias os prometen "estrategia digital". Os entregan un calendario de posts.',
    thought: 'Bonitos carruseles. Cero pacientes nuevos.',
  },
  {
    pain: 'Sabéis que la IA es el futuro. Pero no sabéis cómo implementarla sin romper todo.',
    thought: 'ChatGPT está bien para emails. Pero ¿para mi negocio?',
  },
]

export function ProblemAgitation() {
  return (
    <Section padding="xl" className="bg-belvi-dark">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white tracking-tighter mb-6">
          Vuestro Instagram Luce Genial.
          <br />
          <span className="text-white/40">Vuestra Agenda, No.</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {painPoints.map((point, i) => (
          <Card key={i} variant="glass" hover className="group">
            <p className="text-white/80 text-lg mb-4 leading-relaxed">{point.pain}</p>
            <p className="text-belvi-peach/60 text-sm italic font-accent text-lg">
              "{point.thought}"
            </p>
          </Card>
        ))}
      </div>

      <div className="text-center mt-16">
        <p className="text-xl md:text-2xl text-white/60 max-w-2xl mx-auto leading-relaxed">
          No necesitáis otra agencia.
          <br />
          <span className="text-white font-medium">
            Necesitáis un sistema que convierta mientras dormís.
          </span>
        </p>
      </div>
    </Section>
  )
}
