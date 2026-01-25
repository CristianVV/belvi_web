import React from 'react'
import { Code, TrendingUp, Bot, Users } from 'lucide-react'
import { Section } from '../ui/Section'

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

export function WhyUs() {
  return (
    <Section padding="lg" className="bg-belvi-charcoal border-y border-white/5">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {reasons.map((reason, i) => (
          <div key={i} className="text-center md:text-left">
            <div className="w-12 h-12 bg-belvi-peach/10 rounded-2xl flex items-center justify-center text-belvi-peach mb-4 mx-auto md:mx-0">
              <reason.icon size={24} />
            </div>
            <h3 className="text-white font-bold mb-2">{reason.title}</h3>
            <p className="text-white/50 text-sm leading-relaxed">{reason.description}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
