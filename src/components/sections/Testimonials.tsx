/**
 * @fileoverview Testimonials Section Component
 * @description Client testimonials displayed in glass cards with quotes,
 * attribution, and key metric highlights.
 * 
 * @visual Background: Dark theme
 * @visual Layout: 3-column grid of glass cards
 * @visual Accent: Peach metric badges
 */

import React from 'react'
import { Section } from '../ui/Section'
import { Card } from '../ui/Card'

/**
 * Client testimonials with attribution and success metrics
 */
const testimonials = [
  {
    client: 'J&J / LifeScan',
    person: {
      name: 'Elvira Larraz',
      role: 'Marketing Director',
    },
    quote:
      'OneTouch Reveal® alcanzó el Top 3 de apps de diabetes y es la más premiada del mercado.',
    metric: 'Top 3 en categoría',
  },
  {
    client: 'BDR International',
    person: {
      name: 'René La Fontaine',
      role: 'CEO',
    },
    quote:
      '"La Cápsula del Tiempo" aumentó nuestra facturación exponencialmente. Belvi entendió nuestra visión desde el primer día.',
    metric: 'Crecimiento exponencial',
  },
  {
    client: 'CM International',
    person: {
      name: 'Mariusz Kara',
      role: 'Director Comercial',
    },
    quote: 'Resultados casi inmediatos en ventas. Sin vueltas, sin excusas. Solo resultados.',
    metric: 'Resultados inmediatos',
  },
]

export function Testimonials() {
  return (
    <Section padding="xl" className="bg-belvi-dark">
      <div className="text-center mb-16">
        <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-belvi-peach mb-6">
          Testimonios
        </h2>
        <h3 className="text-4xl md:text-5xl font-display font-bold text-white tracking-tighter">
          Ellos Ya Están Creciendo.
          <br />
          <span className="text-white/40">¿Y Vosotros?</span>
        </h3>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((testimonial, i) => (
          <Card key={i} variant="glass" className="flex flex-col">
            <div className="flex-1">
              <p className="text-white/80 text-lg leading-relaxed mb-6 italic">
                "{testimonial.quote}"
              </p>
            </div>

            <div className="border-t border-white/10 pt-6 mt-auto">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-semibold">{testimonial.person.name}</p>
                  <p className="text-white/40 text-sm">{testimonial.person.role}</p>
                  <p className="text-belvi-peach text-xs mt-1">{testimonial.client}</p>
                </div>
                <div className="text-right">
                  <span className="inline-block bg-belvi-peach/10 text-belvi-peach text-xs px-3 py-1 rounded-full">
                    {testimonial.metric}
                  </span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  )
}
