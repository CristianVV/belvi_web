import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, Check } from 'lucide-react'
import { Section } from '../ui/Section'
import { Card } from '../ui/Card'
import { Button } from '../ui/Button'
import { cn } from '../../lib/utils'
import { ROUTES } from '../../lib/constants'

interface ServiceOffering {
  name: string
  description: string
  value: string
  features: string[]
}

interface ProcessStep {
  number: string
  title: string
  duration: string
  description: string
}

interface Objection {
  objection: string
  response: string
}

interface ServiceDetailProps {
  id: string
  icon: React.ReactNode
  title: string
  headline: string
  subheadline: string
  problemHeadline: string
  problemBody: string
  painPoints: string[]
  solutionHeadline: string
  solutionIntro: string
  offerings: ServiceOffering[]
  benefits: { metric: string; description: string }[]
  process: ProcessStep[]
  guarantee: { headline: string; body: string }
  objections: Objection[]
  ctaHeadline: string
  ctaBody: string
  ctaText: string
}

export function ServiceDetail({
  id,
  icon,
  title,
  headline,
  subheadline,
  problemHeadline,
  problemBody,
  painPoints,
  solutionHeadline,
  solutionIntro,
  offerings,
  benefits,
  process,
  guarantee,
  objections,
  ctaHeadline,
  ctaBody,
  ctaText,
}: ServiceDetailProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <div id={id} className="scroll-mt-32">
      {/* Service Hero */}
      <Section padding="xl" className="bg-belvi-dark border-t border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-16 h-16 bg-belvi-peach/10 rounded-2xl flex items-center justify-center text-belvi-peach mx-auto mb-8">
            {icon}
          </div>
          <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-belvi-peach mb-4">
            {title}
          </h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-white tracking-tighter mb-6">
            {headline}
          </h3>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">{subheadline}</p>
        </div>
      </Section>

      {/* Problem Section */}
      <Section padding="lg" className="bg-belvi-charcoal">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl md:text-4xl font-display font-bold text-white tracking-tighter mb-6">
            {problemHeadline}
          </h3>
          <p className="text-white/60 text-lg leading-relaxed mb-8 whitespace-pre-line">
            {problemBody}
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {painPoints.map((point, i) => (
              <div key={i} className="flex items-start gap-3 text-white/60">
                <span className="text-red-400 mt-1">×</span>
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Solution Section */}
      <Section padding="lg" className="bg-belvi-dark">
        <div className="max-w-4xl mx-auto mb-12">
          <h3 className="text-3xl md:text-4xl font-display font-bold text-white tracking-tighter mb-6">
            {solutionHeadline}
          </h3>
          <p className="text-white/60 text-lg leading-relaxed">{solutionIntro}</p>
        </div>

        {/* Offerings */}
        <div className="space-y-6">
          {offerings.map((offering, i) => (
            <Card key={i} variant="glass" className="p-8">
              <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                <div className="flex-1">
                  <h4 className="text-xl font-bold text-white mb-2">{offering.name}</h4>
                  <p className="text-white/60 mb-4">{offering.description}</p>
                  <p className="text-belvi-peach text-sm font-medium">{offering.value}</p>
                </div>
                <div className="lg:w-64 flex-shrink-0">
                  <ul className="space-y-2">
                    {offering.features.map((feature, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-white/50">
                        <Check size={16} className="text-belvi-peach mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Benefits */}
      <Section padding="lg" className="bg-belvi-charcoal">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl md:text-5xl font-display font-bold text-belvi-peach mb-2">
                {benefit.metric}
              </div>
              <div className="text-white/60 text-sm">{benefit.description}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* Process */}
      <Section padding="lg" className="bg-belvi-dark">
        <h3 className="text-3xl font-display font-bold text-white tracking-tighter mb-12 text-center">
          Cómo Trabajamos
        </h3>
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            {process.map((step, i) => (
              <div key={i} className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-belvi-peach/10 flex items-center justify-center text-belvi-peach font-bold">
                    {step.number}
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-4 mb-2">
                    <h4 className="text-lg font-bold text-white">{step.title}</h4>
                    <span className="text-belvi-peach/60 text-xs">{step.duration}</span>
                  </div>
                  <p className="text-white/60">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Guarantee */}
      <Section padding="md" className="bg-belvi-peach/10">
        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-2xl font-display font-bold text-white mb-4">{guarantee.headline}</h3>
          <p className="text-white/70">{guarantee.body}</p>
        </div>
      </Section>

      {/* FAQ / Objections */}
      <Section padding="lg" className="bg-belvi-dark">
        <h3 className="text-3xl font-display font-bold text-white tracking-tighter mb-12 text-center">
          Preguntas Frecuentes
        </h3>
        <div className="max-w-3xl mx-auto space-y-4">
          {objections.map((item, i) => (
            <div key={i} className="border border-white/10 rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full px-6 py-4 text-left flex items-center justify-between text-white hover:bg-white/5 transition-colors"
              >
                <span className="font-medium">{item.objection}</span>
                <ChevronDown
                  size={20}
                  className={cn(
                    'text-white/40 transition-transform',
                    openFaq === i && 'rotate-180'
                  )}
                />
              </button>
              <div
                className={cn(
                  'overflow-hidden transition-all duration-300',
                  openFaq === i ? 'max-h-96' : 'max-h-0'
                )}
              >
                <p className="px-6 pb-4 text-white/60">{item.response}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section padding="lg" className="bg-belvi-charcoal">
        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-3xl md:text-4xl font-display font-bold text-white tracking-tighter mb-6">
            {ctaHeadline}
          </h3>
          <p className="text-white/60 mb-8 max-w-xl mx-auto">{ctaBody}</p>
          <Link to={ROUTES.contact}>
            <Button size="lg">{ctaText}</Button>
          </Link>
        </div>
      </Section>
    </div>
  )
}
