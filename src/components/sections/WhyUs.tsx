/**
 * @fileoverview WhyUs Section Component
 * @description Quick value proposition section showing 4 key differentiators
 * in a compact horizontal grid layout.
 * 
 * @visual Background: Charcoal with subtle border accents
 * @visual Layout: 4-column responsive grid with icon cards
 * @visual Accent: Peach icons in rounded containers
 */

import React from 'react'
import { Code, TrendingUp, Bot, Users } from 'lucide-react'
import { Section } from '../ui/Section'

/**
 * Value proposition reasons - ordered by impact
 * Each reason highlights a core capability with icon, title, and description
 */
const reasons = [
  {
    icon: Code,
    title: 'Construimos Productos',
    description:
      'Apps web, móviles, APIs y plataformas. Equipos senior que entregan código limpio cada 2 semanas.',
  },
  {
    icon: Bot,
    title: 'Creamos Agentes de IA',
    description:
      'Automatización inteligente, chatbots que cualifican leads, sistemas que trabajan 24/7 por vosotros.',
  },
  {
    icon: TrendingUp,
    title: 'Llenamos Agendas',
    description:
      'SEO, Ads, contenido y funnels de conversión. No solo construimos productos, los hacemos crecer.',
  },
  {
    icon: Users,
    title: 'Conocemos Vuestro Sector',
    description:
      '10+ años en belleza, salud y pharma. Hablamos vuestro idioma y entendemos vuestras regulaciones.',
  },
]

/**
 * WhyUs Section - Quick value proposition grid
 * 
 * @description Compact section displaying 4 key differentiators:
 * - Product development expertise
 * - AI agent capabilities
 * - Growth marketing skills
 * - Industry specialization
 * 
 * Positioned after BrandBar for immediate impact after social proof.
 * 
 * @returns WhyUs section with 4-column feature grid
 */
export function WhyUs() {
  return (
    <Section 
      padding="lg" 
      className="bg-belvi-charcoal border-y border-white/5"
      aria-label="Por qué elegirnos"
    >
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {reasons.map((reason, index) => (
          <div key={index} className="text-center md:text-left">
            {/* Icon Container */}
            <div 
              className="w-12 h-12 bg-belvi-peach/10 rounded-2xl flex items-center justify-center text-belvi-peach mb-4 mx-auto md:mx-0"
              aria-hidden="true"
            >
              <reason.icon size={24} />
            </div>
            {/* Title */}
            <h3 className="text-white font-bold mb-2">{reason.title}</h3>
            {/* Description */}
            <p className="text-white/50 text-sm leading-relaxed">{reason.description}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
