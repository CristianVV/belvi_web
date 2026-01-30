/**
 * @fileoverview HowWeBuild Section Component
 * @description Comprehensive section showcasing capabilities, build process,
 * and technology stack used by the team.
 * 
 * @visual Background: Dark theme with subtle dividers
 * @visual Layout: 3-column grids for capabilities and process steps
 * @visual Accent: Peach icons and phase indicators
 */

import React from 'react'
import { Layers, Cpu, Rocket, GitBranch, Shield, Zap } from 'lucide-react'
import { Section } from '../ui/Section'
import { Card } from '../ui/Card'

/**
 * Technology stack items with category labels
 */
const techStack = [
  { name: 'React / Next.js', category: 'Frontend' },
  { name: 'Node.js / Python', category: 'Backend' },
  { name: 'Flutter', category: 'Mobile' },
  { name: 'OpenAI / Gemini / Claude', category: 'LLMs' },
  { name: 'LangChain / CrewAI', category: 'AI Agents' },
  { name: 'PostgreSQL / Redis', category: 'Data' },
  { name: 'AWS / Vercel', category: 'Cloud' },
  { name: 'n8n / Make', category: 'Automation' },
]

const buildProcess = [
  {
    icon: Layers,
    phase: '01',
    title: 'Discovery & Arquitectura',
    duration: '1-2 semanas',
    description:
      'Mapeamos vuestros procesos, definimos requisitos funcionales y diseñamos la arquitectura técnica. Salida: especificación detallada y prototipo navegable.',
  },
  {
    icon: GitBranch,
    phase: '02',
    title: 'Desarrollo Iterativo',
    duration: 'Sprints de 2 semanas',
    description:
      'Construimos en ciclos cortos con demos frecuentes. Veis progreso real cada dos semanas. Ajustamos rumbo basándonos en vuestro feedback.',
  },
  {
    icon: Rocket,
    phase: '03',
    title: 'Lanzamiento & Evolución',
    duration: 'Continuo',
    description:
      'Desplegamos en producción, monitorizamos métricas, iteramos basándonos en datos reales. El producto mejora con cada ciclo.',
  },
]

const capabilities = [
  {
    icon: Cpu,
    title: 'Agentes de IA Custom',
    description:
      'Desarrollamos agentes inteligentes entrenados con vuestros datos. Cualificación de leads, atención al cliente, generación de contenido. No chatbots genéricos: IA que entiende vuestro negocio.',
  },
  {
    icon: Zap,
    title: 'Automatización de Procesos',
    description:
      'Conectamos vuestros sistemas para eliminar trabajo manual. CRM, calendario, email, WhatsApp: todo sincronizado y funcionando sin intervención humana.',
  },
  {
    icon: Shield,
    title: 'Apps Web & Móvil',
    description:
      'Desde MVPs para validar ideas hasta plataformas complejas con miles de usuarios. Código limpio, arquitectura escalable, experiencia de usuario impecable.',
  },
]

export function HowWeBuild() {
  return (
    <Section padding="xl" className="bg-belvi-dark">
      <div className="text-center mb-16">
        <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-belvi-peach mb-6">
          Cómo Construimos
        </h2>
        <h3 className="text-4xl md:text-5xl font-display font-bold text-white tracking-tighter mb-6">
          Equipos Senior. Entregas Frecuentes.
          <br />
          <span className="text-white/40">Productos que Funcionan.</span>
        </h3>
        <p className="text-white/60 max-w-2xl mx-auto text-lg">
          No somos una fábrica de código. Somos un equipo de producto que combina desarrollo,
          IA y estrategia de negocio para construir soluciones que generan impacto real.
        </p>
      </div>

      {/* Capabilities */}
      <div className="grid md:grid-cols-3 gap-6 mb-20">
        {capabilities.map((cap, i) => (
          <Card key={i} variant="glass" hover className="p-8">
            <div className="w-12 h-12 bg-belvi-peach/10 rounded-2xl flex items-center justify-center text-belvi-peach mb-6">
              <cap.icon size={24} />
            </div>
            <h4 className="text-lg font-bold text-white mb-3">{cap.title}</h4>
            <p className="text-white/50 text-sm leading-relaxed">{cap.description}</p>
          </Card>
        ))}
      </div>

      {/* Build Process */}
      <div className="max-w-4xl mx-auto mb-20">
        <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/40 mb-8 text-center">
          Nuestro Proceso
        </h4>
        <div className="grid md:grid-cols-3 gap-8">
          {buildProcess.map((step, i) => (
            <div key={i} className="relative">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 rounded-full bg-belvi-peach/10 flex items-center justify-center">
                  <step.icon size={18} className="text-belvi-peach" />
                </div>
                <span className="text-belvi-peach font-mono text-sm">{step.phase}</span>
              </div>
              <h5 className="text-white font-bold mb-2">{step.title}</h5>
              <span className="text-belvi-peach/60 text-xs block mb-3">{step.duration}</span>
              <p className="text-white/50 text-sm">{step.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack */}
      <div className="border-t border-white/5 pt-12">
        <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/40 mb-8 text-center">
          Stack Tecnológico
        </h4>
        <div className="flex flex-wrap justify-center gap-4">
          {techStack.map((tech, i) => (
            <div
              key={i}
              className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm"
            >
              <span className="text-white">{tech.name}</span>
              <span className="text-white/30 ml-2 text-xs">{tech.category}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
