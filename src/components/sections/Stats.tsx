/**
 * @fileoverview Stats Section Component
 * @description High-impact statistics section with peach gradient background,
 * showcasing key business metrics and social proof.
 * 
 * @visual Background: Peach/coral gradient with nebula cloud overlay
 * @visual Typography: Large bold numbers with black text for contrast
 * @visual Layout: 4-column responsive grid
 */

import React from 'react'
import { Section } from '../ui/Section'
import { STATS } from '../../lib/constants'

/**
 * Stats Section - Social proof through metrics
 * 
 * @description Displays key performance metrics including:
 * - Revenue generated (+10M€)
 * - IA availability (24/7)
 * - Average growth rate (3x)
 * - Years of industry experience (10+)
 * 
 * Uses dark text on peach background for maximum contrast and visual break
 * from the darker sections above and below.
 * 
 * @returns Stats section with 4-column metrics grid
 */
export function Stats() {
  return (
    <Section 
      padding="xl" 
      className="satellite-stats" 
      container={false}
      aria-label="Estadísticas de resultados"
    >
      <div className="max-w-5xl mx-auto px-6 text-center text-black">
        {/* Section Header */}
        <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-black/60 mb-4">
          Los Marketeros Mienten. Los Números No.
        </h2>
        <p className="text-black/60 mb-16 max-w-xl mx-auto">
          Resultados medibles. Sin humo. Preguntad a J&J, BDR International o CM International.
        </p>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {STATS.map((stat, index) => (
            <div 
              key={index} 
              className="text-center"
              role="figure"
              aria-label={`${stat.label}: ${stat.value}`}
            >
              {/* Stat Value - Large Typography */}
              <div className="text-5xl md:text-6xl lg:text-7xl font-display font-bold tracking-tighter mb-2">
                {stat.value}
              </div>
              {/* Stat Label */}
              <div className="text-sm font-bold text-black/80 mb-1">
                {stat.label}
              </div>
              {/* Stat Description */}
              <div className="text-xs text-black/50">
                {stat.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
