/**
 * @fileoverview ServicesOverview Section Component
 * @description Grid display of all service offerings with icons, descriptions,
 * and technology tags linking to detailed service pages.
 * 
 * @visual Background: Charcoal background
 * @visual Layout: 3-column responsive grid of glass cards
 * @visual Interaction: Hover effects with icon scaling
 */

import React from 'react'
import { Link } from 'react-router-dom'
import { Bot, Target, Code, Palette, Compass } from 'lucide-react'
import { Section } from '../ui/Section'
import { Card } from '../ui/Card'
import { ROUTES } from '../../lib/constants'

/**
 * Service offerings with routing, icons, and tags
 */
const services = [
  {
    id: 'ai_automation',
    icon: Bot,
    title: 'Agentes de IA & Automatización',
    description:
      'Desarrollamos agentes inteligentes que cualifican leads, atienden clientes 24/7 y automatizan procesos repetitivos. Entrenados con vuestros datos, integrados con vuestras herramientas.',
    tags: ['LLMs', 'RAG', 'Workflows', 'Integraciones'],
  },
  {
    id: 'desarrollo_software',
    icon: Code,
    title: 'Desarrollo de Software',
    description:
      'Apps web, móviles y APIs construidas por equipos senior. Desde MVPs para validar ideas hasta plataformas escalables con miles de usuarios.',
    tags: ['React', 'Flutter', 'Node.js', 'APIs'],
  },
  {
    id: 'marketing_digital',
    icon: Target,
    title: 'Marketing de Rendimiento',
    description:
      'Campañas de adquisición que generan leads cualificados, no vanity metrics. SEO, SEM y Social Ads con foco en conversión y ROI medible.',
    tags: ['Google Ads', 'Meta Ads', 'SEO', 'Analytics'],
  },
  {
    id: 'branding_diseno',
    icon: Palette,
    title: 'Branding & Producto',
    description:
      'Estrategia de marca, identidad visual y diseño de producto. Interfaces que transmiten premium y experiencias que convierten visitantes en clientes.',
    tags: ['UX/UI', 'Branding', 'Design Systems'],
  },
  {
    id: 'consultoria_estrategica',
    icon: Compass,
    title: 'Consultoría de Producto',
    description:
      'Auditorías técnicas, roadmaps de producto y estrategia de IA. Os ayudamos a decidir qué construir, cómo y con qué prioridad.',
    tags: ['Discovery', 'Roadmap', 'Tech Due Diligence'],
  },
]

export function ServicesOverview() {
  return (
    <Section padding="xl" className="bg-belvi-charcoal">
      <div className="text-center mb-16">
        <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-belvi-peach mb-6">
          Servicios
        </h2>
        <h3 className="text-4xl md:text-5xl font-display font-bold text-white tracking-tighter mb-6">
          Del Concepto al Producto.
          <br />
          <span className="text-white/40">Del Producto al Crecimiento.</span>
        </h3>
        <p className="text-white/60 max-w-2xl mx-auto text-lg leading-relaxed">
          Combinamos desarrollo de software, inteligencia artificial y marketing de rendimiento.
          Un solo equipo que construye, lanza y escala productos digitales.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <Link key={service.id} to={`${ROUTES.services}#${service.id}`}>
            <Card variant="glass" hover className="h-full group cursor-pointer">
              <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-belvi-peach mb-6 group-hover:scale-110 transition-transform">
                <service.icon size={24} />
              </div>
              <h4 className="text-lg font-bold text-white mb-3">{service.title}</h4>
              <p className="text-white/50 text-sm leading-relaxed mb-4">{service.description}</p>
              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] px-2 py-1 rounded-full bg-white/5 text-white/40"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </Section>
  )
}
