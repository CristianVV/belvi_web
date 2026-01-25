import React from 'react'
import { Link } from 'react-router-dom'
import { Brain, BarChart3, Award, Eye, Users } from 'lucide-react'
import { PageLayout } from '../components/layout'
import { Section } from '../components/ui/Section'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { ROUTES, CONTACT } from '../lib/constants'

const values = [
  {
    name: 'IA con Criterio',
    description: 'Usamos inteligencia artificial como herramienta, no como muleta.',
    manifestation:
      'Cada sistema que construimos tiene lógica de negocio detrás. No automatizamos por automatizar. La IA amplifica. Las decisiones estratégicas siguen siendo vuestras.',
    icon: Brain,
  },
  {
    name: 'Resultados Sobre Promesas',
    description: 'Los PowerPoints no pagan facturas. Los clientes nuevos, sí.',
    manifestation:
      'Medimos todo. Leads cualificados. Coste por adquisición. Ratio de conversión. Si no podemos demostrarlo con números, no lo presumimos.',
    icon: BarChart3,
  },
  {
    name: 'Expertise de Sector',
    description: 'Hablamos vuestro idioma porque llevamos una década en vuestro mundo.',
    manifestation:
      "Sabemos que 'compliance' no es una palabra de moda para vosotros, es una realidad diaria. Entendemos la diferencia entre lanzar una crema y un dispositivo médico.",
    icon: Award,
  },
  {
    name: 'Transparencia Radical',
    description: 'Sin letra pequeña. Sin sorpresas. Sin excusas.',
    manifestation:
      'Tenéis acceso total a vuestras métricas en tiempo real. Si algo no funciona, lo decimos antes de que lo descubráis.',
    icon: Eye,
  },
  {
    name: 'Humano + Máquina',
    description: 'La tecnología sin empatía es ruido. La empatía sin eficiencia es frustración.',
    manifestation:
      'Nuestros agentes de IA cualifican leads, pero un humano cierra la venta. Lo mejor de ambos mundos, sin compromisos.',
    icon: Users,
  },
]

const differentiators = [
  {
    headline: 'IA que Entiende Vuestro Sector',
    text: 'Nuestros sistemas no son chatbots genéricos. Están entrenados con el lenguaje, objeciones y flujos de conversión específicos de belleza, salud y life sciences.',
  },
  {
    headline: 'Presencia Local, Alcance Global',
    text: 'Sede en Madrid, operaciones en Medellín. Hablamos español de España y entendemos los matices del mercado hispanohablante. Pero también hemos trabajado con multinacionales.',
  },
  {
    headline: '10+ Años en Vuestras Industrias',
    text: 'No llegamos a aprender. Llegamos sabiendo. Hemos posicionado apps de diabetes en el Top 3. Hemos lanzado líneas de cosmética en mercados saturados.',
  },
  {
    headline: 'Resultados Medibles, No Promesas Vagas',
    text: '+300 leads mensuales. 70% reducción en costes de adquisición. 24/7 atención cualificada. Estos no son objetivos. Son resultados reales de clientes reales.',
  },
]

export function About() {
  return (
    <PageLayout>
      {/* Hero */}
      <Section padding="xl" className="pt-40 bg-belvi-dark">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white tracking-tighter mb-6 leading-[0.95]">
            No Somos una Agencia.
            <br />
            <span className="text-white/40">
              Somos Vuestro Departamento de Crecimiento con IA.
            </span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
            Combinamos 10+ años de experiencia en belleza, salud y life sciences con sistemas de
            inteligencia artificial que trabajan por vosotros 24/7. Estrategia humana. Ejecución
            autónoma.
          </p>
        </div>
      </Section>

      {/* Company Story */}
      <Section padding="lg" className="bg-belvi-charcoal">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-belvi-peach mb-6">
            Nuestra Historia
          </h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold text-white tracking-tighter mb-8">
            De Agencia Tradicional a Arquitectos de Crecimiento Autónomo
          </h3>

          <div className="space-y-6 text-white/60 text-lg leading-relaxed">
            <p>
              Belvi nació en Madrid con una premisa simple: las marcas de belleza, salud y ciencias
              de la vida merecen más que campañas bonitas. Merecen resultados medibles. Durante
              años, construimos estrategias de marketing, lanzamos productos al Top 3 de sus
              categorías y ayudamos a empresas desde startups de cosmética hasta gigantes
              farmacéuticos como Johnson & Johnson a conectar con sus audiencias.
            </p>
            <p>
              Pero había un problema. Veíamos cómo nuestros clientes conseguían leads... y luego los
              perdían. El cuello de botella no era la creatividad ni la estrategia. Era el tiempo
              humano. Equipos saturados. Seguimientos que nunca ocurrían. Oportunidades que morían
              en bandejas de entrada.
            </p>
            <p>
              En 2024, dejamos de ser una agencia convencional. Construimos BelvIA: sistemas de
              inteligencia artificial que cualifican leads, responden en segundos y trabajan
              mientras vuestro equipo duerme. No automatización básica. Inteligencia real que
              entiende vuestro sector, habla vuestro idioma y convierte conversaciones en citas.{' '}
              <span className="text-white font-medium">
                Ahora no vendemos campañas. Construimos máquinas de crecimiento.
              </span>
            </p>
          </div>
        </div>
      </Section>

      {/* Mission & Vision */}
      <Section padding="lg" className="bg-belvi-dark">
        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <Card variant="glass" className="p-8">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.4em] text-belvi-peach mb-4">
              Misión
            </h3>
            <p className="text-xl text-white font-display mb-4">
              Liberar a las marcas de belleza, salud y life sciences del trabajo repetitivo.
            </p>
            <p className="text-white/50">
              Creemos que el marketing del futuro no trata de hacer más, sino de hacer lo correcto.
              Nuestros sistemas de IA absorben las tareas que drenan tiempo, mientras vuestro equipo
              humano se dedica a construir relaciones, innovar y crecer.
            </p>
          </Card>

          <Card variant="glass" className="p-8">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.4em] text-belvi-peach mb-4">
              Visión
            </h3>
            <p className="text-xl text-white font-display mb-4">
              Ser el partner de crecimiento autónomo de referencia en el mundo hispanohablante.
            </p>
            <p className="text-white/50">
              El éxito para nosotros es simple: que vuestras agendas estén llenas, vuestros equipos
              liberados y vuestro crecimiento sea predecible. Que dejéis de perseguir leads y
              empecéis a elegirlos.
            </p>
          </Card>
        </div>
      </Section>

      {/* Values */}
      <Section padding="xl" className="bg-belvi-charcoal">
        <div className="text-center mb-16">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-belvi-peach mb-6">
            Nuestros Valores
          </h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold text-white tracking-tighter">
            Lo Que Nos Define
          </h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {values.map((value, i) => (
            <Card key={i} variant="glass" className="p-6" hover>
              <div className="w-12 h-12 bg-belvi-peach/10 rounded-2xl flex items-center justify-center text-belvi-peach mb-4">
                <value.icon size={24} />
              </div>
              <h4 className="text-lg font-bold text-white mb-2">{value.name}</h4>
              <p className="text-belvi-peach/80 text-sm mb-3">{value.description}</p>
              <p className="text-white/50 text-sm">{value.manifestation}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Team */}
      <Section padding="lg" className="bg-belvi-dark">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-belvi-peach mb-6">
            El Equipo
          </h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold text-white tracking-tighter mb-8">
            El Equipo Detrás de Vuestro Crecimiento
          </h3>
          <p className="text-white/60 text-lg mb-12 leading-relaxed">
            No somos un ejército. Somos un equipo senior, compacto y obsesionado con los resultados.
            Cada persona en Belvi tiene experiencia directa en los sectores que servimos: hemos
            trabajado dentro de empresas de cosmética, hemos lanzado productos farmacéuticos, hemos
            construido software para clínicas. No somos consultores que leen informes. Somos
            operadores que han estado en las trincheras.
          </p>

          {/* Team Member - Founder */}
          <Card variant="glass" className="p-8">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-24 h-24 bg-belvi-peach/20 rounded-2xl flex items-center justify-center flex-shrink-0">
                <span className="text-4xl font-display font-bold text-belvi-peach">CV</span>
              </div>
              <div>
                <h4 className="text-xl font-bold text-white mb-1">Cristian Vidal</h4>
                <p className="text-belvi-peach text-sm mb-2">Founder & CEO</p>
                <p className="text-white/50 italic mb-4">
                  "Donde otros ven marketing, yo veo sistemas de crecimiento."
                </p>
                <p className="text-white/60">
                  10+ años diseñando estrategias digitales para marcas de belleza y salud.
                  Ex-consultor para Johnson & Johnson, Mary Kay y BDR International. Obsesionado con
                  construir máquinas que conviertan atención en ingresos.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </Section>

      {/* Why Choose Us */}
      <Section padding="lg" className="bg-belvi-charcoal">
        <div className="text-center mb-16">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-belvi-peach mb-6">
            Por qué nosotros
          </h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold text-white tracking-tighter">
            Por Qué Belvi y No Otra Agencia
          </h3>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {differentiators.map((diff, i) => (
            <div key={i} className="border-l-2 border-belvi-peach/30 pl-6">
              <h4 className="text-lg font-bold text-white mb-2">{diff.headline}</h4>
              <p className="text-white/50">{diff.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Locations */}
      <Section padding="md" className="bg-belvi-dark">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-belvi-peach mb-8 text-center">
            Dónde Estamos
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {CONTACT.locations.map((loc, i) => (
              <Card key={i} variant="outline" className="p-6 text-center">
                <h3 className="text-xl font-bold text-white mb-1">{loc.city}</h3>
                <p className="text-white/40 text-sm mb-2">{loc.country}</p>
                <span className="inline-block bg-belvi-peach/10 text-belvi-peach text-xs px-3 py-1 rounded-full">
                  {loc.note}
                </span>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section padding="xl" className="bg-belvi-charcoal">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white tracking-tighter mb-6">
            Dejad de Perseguir Leads.
            <br />
            <span className="text-belvi-peach">Empezad a Elegirlos.</span>
          </h2>
          <p className="text-white/60 mb-8 max-w-xl mx-auto">
            Una conversación de 30 minutos puede cambiar cómo crece vuestro negocio. Sin compromiso.
            Sin presión. Solo un análisis honesto de dónde estáis y cómo podemos ayudaros.
          </p>
          <Link to={ROUTES.contact}>
            <Button size="lg">Reservar Consulta Gratuita</Button>
          </Link>
        </div>
      </Section>
    </PageLayout>
  )
}
