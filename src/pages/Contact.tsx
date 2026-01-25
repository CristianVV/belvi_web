import React, { useState } from 'react'
import { Mail, Phone, MessageCircle, MapPin, ChevronDown, Clock, CheckCircle, FileText } from 'lucide-react'
import { PageLayout } from '../components/layout'
import { Section } from '../components/ui/Section'
import { Card } from '../components/ui/Card'
import { ContactForm } from '../components/features/ContactForm'
import { cn } from '../lib/utils'
import { CONTACT } from '../lib/constants'

const timeline = [
  {
    time: 'En menos de 24h',
    title: 'Respuesta garantizada',
    description:
      'Recibiréis un email nuestro con opciones de horario para la llamada. Si es urgente, escribidnos por WhatsApp.',
    icon: Clock,
  },
  {
    time: 'En la llamada (30 min)',
    title: 'Conversación estratégica',
    description:
      'Escucharemos vuestro reto, haremos preguntas, y si vemos que podemos ayudaros, os explicaremos cómo.',
    icon: CheckCircle,
  },
  {
    time: 'Después de la llamada',
    title: 'Propuesta clara',
    description:
      'Si decidís seguir adelante, recibiréis una propuesta detallada en 48-72h con alcance, tiempos y presupuesto.',
    icon: FileText,
  },
]

const faqs = [
  {
    question: '¿Cuánto tardáis en responder?',
    answer:
      'Menos de 24 horas laborables. Si es viernes por la noche, contad con el lunes. Si es urgente de verdad, escribidnos por WhatsApp y lo vemos.',
  },
  {
    question: '¿Tenéis un mínimo de proyecto?',
    answer:
      'Sí. Nuestros proyectos empiezan en 3.000 EUR para servicios puntuales y 1.500 EUR/mes para retainers. Si vuestro presupuesto es menor, os recomendaremos alternativas que encajen mejor.',
  },
  {
    question: '¿Trabajáis con cualquier sector?',
    answer:
      'Nos especializamos en Beauty, Salud y Life Sciences porque es donde más valor aportamos. Dicho esto, hemos trabajado con retail, tech, y servicios profesionales. Si dudáis, preguntad.',
  },
  {
    question: '¿Cómo es el proceso de trabajo?',
    answer:
      '1) Llamada de descubrimiento gratuita. 2) Propuesta detallada en 48-72h. 3) Kick-off y definición de objetivos. 4) Ejecución con checkpoints semanales. 5) Reportes mensuales con métricas reales.',
  },
]

const objections = [
  {
    objection: 'No estoy seguro/a de si necesito esto',
    response:
      'Normal. La mayoría de nuestros mejores clientes tampoco estaban seguros al principio. Por eso ofrecemos una llamada sin compromiso. En 30 minutos sabréis si tiene sentido.',
  },
  {
    objection: 'Seguro que es demasiado caro para nosotros',
    response:
      'Depende. No somos la opción más barata, eso es cierto. Pero tampoco la más cara. Lo que sí somos es la opción que genera resultados. Un cliente nuestro recuperó la inversión de un año en los primeros 3 meses.',
  },
  {
    objection: 'Ya me han quemado otras agencias antes',
    response:
      'Lo entendemos. El 80% de nuestros clientes vienen con cicatrices de agencias anteriores. Por eso trabajamos diferente: métricas reales, comunicación transparente, y si no cumplimos, no cobramos.',
  },
  {
    objection: 'No soy muy técnico/a',
    response:
      'Perfecto. Nuestro trabajo es traducir lo complejo en simple. No os vamos a abrumar con jerga técnica. Os explicaremos todo como si fuerais amigos tomando un café.',
  },
]

export function Contact() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <PageLayout>
      {/* Hero */}
      <Section padding="xl" className="pt-40 bg-belvi-dark">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white tracking-tighter mb-6">
            Vuestra próxima fase de crecimiento empieza con una{' '}
            <span className="text-belvi-peach">conversación</span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            30 minutos. Sin compromiso. Sin venta agresiva. Solo una conversación honesta para ver
            si encajamos y cómo podemos ayudaros a escalar.
          </p>
        </div>
      </Section>

      {/* Form Section */}
      <Section padding="lg" className="bg-belvi-charcoal">
        <div className="grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-3">
            <ContactForm />
          </div>

          <div className="lg:col-span-2 space-y-8">
            {/* What Happens Next */}
            <Card variant="outline" className="p-6">
              <h3 className="text-lg font-bold text-white mb-6">¿Qué pasa después?</h3>
              <div className="space-y-6">
                {timeline.map((step, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-belvi-peach/10 flex items-center justify-center flex-shrink-0">
                      <step.icon size={18} className="text-belvi-peach" />
                    </div>
                    <div>
                      <span className="text-belvi-peach text-xs">{step.time}</span>
                      <h4 className="text-white font-medium">{step.title}</h4>
                      <p className="text-white/50 text-sm">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* No Pressure */}
            <Card variant="glass" className="p-6">
              <h3 className="text-lg font-bold text-white mb-3">Cero presión. En serio.</h3>
              <p className="text-white/50 text-sm">
                No vamos a llamaros 15 veces. No vamos a enviaros 20 emails de seguimiento. No vamos
                a haceros sentir culpables por no contratar. Si no es el momento, no pasa nada.
                Cuando estéis listos, aquí estaremos.
              </p>
            </Card>
          </div>
        </div>
      </Section>

      {/* Common Objections */}
      <Section padding="lg" className="bg-belvi-dark">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-belvi-peach mb-6 text-center">
            Lo que estáis pensando
          </h2>
          <h3 className="text-3xl font-display font-bold text-white tracking-tighter mb-12 text-center">
            Preguntas que probablemente os estéis haciendo
          </h3>

          <div className="space-y-4">
            {objections.map((item, i) => (
              <Card key={i} variant="outline" className="p-6">
                <h4 className="text-white font-medium mb-2">"{item.objection}"</h4>
                <p className="text-white/50 text-sm">{item.response}</p>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section padding="lg" className="bg-belvi-charcoal">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-display font-bold text-white tracking-tighter mb-12 text-center">
            Lo que todo el mundo pregunta
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-white/10 rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between text-white hover:bg-white/5 transition-colors"
                >
                  <span className="font-medium">{faq.question}</span>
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
                    openFaq === i ? 'max-h-48' : 'max-h-0'
                  )}
                >
                  <p className="px-6 pb-4 text-white/60">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Alternative Contact */}
      <Section padding="lg" className="bg-belvi-dark">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-belvi-peach mb-6 text-center">
            Otras formas de contacto
          </h2>
          <h3 className="text-2xl font-display font-bold text-white tracking-tighter mb-12 text-center">
            ¿Preferís otro canal?
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card variant="glass" className="p-6 text-center">
              <Mail className="w-8 h-8 text-belvi-peach mx-auto mb-4" />
              <h4 className="text-white font-medium mb-1">Email</h4>
              <a
                href={`mailto:${CONTACT.email}`}
                className="text-belvi-peach hover:underline text-sm"
              >
                {CONTACT.email}
              </a>
              <p className="text-white/40 text-xs mt-2">Respondemos en &lt;24h</p>
            </Card>

            <Card variant="glass" className="p-6 text-center">
              <Phone className="w-8 h-8 text-belvi-peach mx-auto mb-4" />
              <h4 className="text-white font-medium mb-1">Teléfono</h4>
              <a href={`tel:${CONTACT.phone}`} className="text-belvi-peach hover:underline text-sm">
                {CONTACT.phone}
              </a>
              <p className="text-white/40 text-xs mt-2">L-V, 9:00-18:00</p>
            </Card>

            <Card variant="glass" className="p-6 text-center">
              <MessageCircle className="w-8 h-8 text-belvi-peach mx-auto mb-4" />
              <h4 className="text-white font-medium mb-1">WhatsApp</h4>
              <a
                href={`https://wa.me/${CONTACT.whatsapp.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-belvi-peach hover:underline text-sm"
              >
                Abrir WhatsApp
              </a>
              <p className="text-white/40 text-xs mt-2">Para mensajes rápidos</p>
            </Card>

            <Card variant="glass" className="p-6 text-center">
              <MapPin className="w-8 h-8 text-belvi-peach mx-auto mb-4" />
              <h4 className="text-white font-medium mb-1">Oficinas</h4>
              <p className="text-white/60 text-sm">Madrid & Medellín</p>
              <p className="text-white/40 text-xs mt-2">Reuniones con cita previa</p>
            </Card>
          </div>
        </div>
      </Section>

      {/* Final CTA */}
      <Section padding="lg" className="bg-belvi-peach/10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-display font-bold text-white tracking-tighter mb-4">
            Nuestra promesa
          </h2>
          <p className="text-white/70 mb-8">
            Si después de la llamada sentís que hemos desperdiciado vuestro tiempo, os enviamos un
            vale de 50€ para el restaurante que elijáis. Nunca ha pasado, pero la oferta está ahí.
          </p>
          <div className="inline-block bg-white/5 px-6 py-3 rounded-full">
            <p className="text-white/60 text-sm">
              <span className="text-white font-medium">Sin resultados, sin factura.</span> En
              proyectos de marketing de resultados, si no alcanzamos los KPIs acordados, no
              cobramos la parte variable.
            </p>
          </div>
        </div>
      </Section>
    </PageLayout>
  )
}
