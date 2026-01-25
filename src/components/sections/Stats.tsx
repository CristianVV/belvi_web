import React from 'react'
import { Section } from '../ui/Section'
import { STATS } from '../../lib/constants'

export function Stats() {
  return (
    <Section padding="xl" className="satellite-stats" container={false}>
      <div className="max-w-5xl mx-auto px-6 text-center text-black">
        <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-black/60 mb-4">
          Los Marketeros Mienten. Los Números No.
        </h2>
        <p className="text-black/60 mb-16 max-w-xl mx-auto">
          Resultados medibles. Sin humo. Preguntad a J&J, BDR International o CM International.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {STATS.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-5xl md:text-6xl lg:text-7xl font-display font-bold tracking-tighter mb-2">
                {stat.value}
              </div>
              <div className="text-sm font-bold text-black/80 mb-1">{stat.label}</div>
              <div className="text-xs text-black/50">{stat.description}</div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
