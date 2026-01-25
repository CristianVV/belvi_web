import React from 'react'
import { PageLayout } from '../components/layout'
import { Section } from '../components/ui/Section'
import { BRAND } from '../lib/constants'

export function LegalNotice() {
  const currentYear = new Date().getFullYear()

  return (
    <PageLayout>
      <Section padding="xl" className="pt-40 bg-belvi-dark">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white tracking-tighter mb-6">
            Aviso Legal
          </h1>
          <p className="text-white/60 text-sm">
            Última actualización: Enero {currentYear}
          </p>
        </div>
      </Section>

      <Section padding="lg" className="bg-belvi-charcoal">
        <article className="max-w-3xl mx-auto prose prose-invert prose-sm">
          {/* Identificación del titular */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">1. Identificación del Titular</h2>
            <p className="text-white/70 mb-4">
              En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la
              Sociedad de la Información y Comercio Electrónico, se informa:
            </p>
            <div className="bg-white/5 rounded-xl p-6 space-y-3 text-white/70">
              <p><strong className="text-white">Denominación social:</strong> Belvi Digital SLU y Belvi Digital SAS</p>
              <p><strong className="text-white">Nombre comercial:</strong> {BRAND.fullName}</p>
              <p><strong className="text-white">CIF/NIF:</strong> ESB87301958</p>
              <p><strong className="text-white">Domicilio social:</strong> C. Valgrande, 22, 28108 Alcobendas, Madrid</p>
              <p><strong className="text-white">Email de contacto:</strong> legal@belvi.es</p>
              <p><strong className="text-white">Sitio web:</strong> https://belvi.es</p>
            </div>
          </section>

          {/* Objeto */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">2. Objeto</h2>
            <p className="text-white/70 mb-4">
              El presente Aviso Legal regula el acceso y uso del sitio web https://belvi.es (en adelante,
              el "Sitio Web"), así como la información y servicios que a través de él se ofrecen.
            </p>
            <p className="text-white/70">
              {BRAND.fullName} se dedica a la prestación de servicios de marketing digital, desarrollo de
              software, inteligencia artificial y soluciones tecnológicas para empresas.
            </p>
          </section>

          {/* Condiciones de uso */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">3. Condiciones de Uso</h2>
            <p className="text-white/70 mb-4">
              El acceso a este Sitio Web es gratuito salvo en lo relativo al coste de la conexión a
              través de la red de telecomunicaciones suministrada por el proveedor de acceso contratado
              por el usuario.
            </p>
            <p className="text-white/70 mb-4">
              El usuario se compromete a hacer un uso adecuado de los contenidos y servicios que
              {BRAND.fullName} ofrece y a no emplearlos para:
            </p>
            <ul className="list-disc list-inside text-white/70 space-y-2 ml-4">
              <li>Realizar actividades ilícitas o contrarias a la buena fe y al orden público.</li>
              <li>Difundir contenidos de carácter racista, xenófobo, pornográfico, de apología del terrorismo o que atenten contra los derechos humanos.</li>
              <li>Provocar daños en los sistemas físicos y lógicos de {BRAND.fullName} o de terceros.</li>
              <li>Intentar acceder a áreas restringidas de los sistemas informáticos.</li>
              <li>Introducir virus informáticos, gusanos, troyanos o cualquier otro código malicioso.</li>
            </ul>
          </section>

          {/* Propiedad intelectual */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">4. Propiedad Intelectual e Industrial</h2>
            <p className="text-white/70 mb-4">
              Todos los contenidos del Sitio Web, incluyendo sin limitación textos, gráficos, imágenes,
              logotipos, iconos, software, nombres comerciales, marcas y cualquier otro signo susceptible
              de uso industrial o comercial, están sujetos a derechos de propiedad intelectual e industrial
              de {BRAND.fullName} o de terceros titulares que han autorizado su inclusión.
            </p>
            <p className="text-white/70 mb-4">
              En ningún caso se entenderá que el acceso y navegación del usuario implica renuncia,
              transmisión, licencia o cesión total o parcial de dichos derechos por parte de
              {BRAND.fullName}.
            </p>
            <p className="text-white/70">
              El usuario únicamente tiene derecho a un uso privado de los contenidos, sin fines comerciales,
              y a realizar copias para ese uso exclusivo, siempre que se cite la fuente y se respeten los
              derechos de propiedad intelectual e industrial.
            </p>
          </section>

          {/* Exclusión de garantías */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">5. Exclusión de Garantías y Responsabilidad</h2>
            <p className="text-white/70 mb-4">
              {BRAND.fullName} no se hace responsable de:
            </p>
            <ul className="list-disc list-inside text-white/70 space-y-2 ml-4 mb-4">
              <li>Los posibles daños derivados de interferencias, omisiones, interrupciones, virus informáticos, averías telefónicas o desconexiones en el funcionamiento del sistema electrónico.</li>
              <li>Los retrasos o bloqueos en el uso causados por deficiencias o sobrecargas de Internet o en otros sistemas electrónicos.</li>
              <li>La imposibilidad de prestar el servicio o permitir el acceso por causas no imputables a {BRAND.fullName}.</li>
              <li>Los daños que puedan causarse por terceros mediante intromisiones ilegítimas fuera del control de {BRAND.fullName}.</li>
            </ul>
            <p className="text-white/70">
              {BRAND.fullName} se reserva el derecho a interrumpir el acceso al Sitio Web en cualquier
              momento y sin previo aviso, ya sea por motivos técnicos, de seguridad, de control, de
              mantenimiento, o por cualquier otra causa justificada.
            </p>
          </section>

          {/* Enlaces */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">6. Enlaces a Terceros</h2>
            <p className="text-white/70 mb-4">
              El Sitio Web puede contener enlaces a sitios web de terceros. {BRAND.fullName} no asume
              ninguna responsabilidad respecto a la información contenida en dichos sitios web, ni
              garantiza la fiabilidad, exactitud, exhaustividad o veracidad de la información de los
              mismos.
            </p>
            <p className="text-white/70">
              La inclusión de enlaces a otros sitios web no implica ningún tipo de asociación, fusión
              o participación con las entidades conectadas.
            </p>
          </section>

          {/* Modificaciones */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">7. Modificaciones</h2>
            <p className="text-white/70">
              {BRAND.fullName} se reserva el derecho a realizar las modificaciones que considere oportunas
              en el presente Aviso Legal, sin necesidad de previo aviso. Dichas modificaciones entrarán
              en vigor desde el momento de su publicación en el Sitio Web. El usuario acepta que es su
              responsabilidad revisar periódicamente este Aviso Legal.
            </p>
          </section>

          {/* Legislación aplicable */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">8. Legislación Aplicable y Jurisdicción</h2>
            <p className="text-white/70 mb-4">
              El presente Aviso Legal se rige en todos y cada uno de sus extremos por la legislación
              española.
            </p>
            <p className="text-white/70">
              Para la resolución de cualquier controversia que pudiera derivarse del acceso o uso del
              Sitio Web, {BRAND.fullName} y el usuario acuerdan someterse expresamente a los Juzgados
              y Tribunales de Madrid, España, con renuncia expresa a cualquier otro fuero que pudiera
              corresponderles.
            </p>
          </section>

          {/* Contacto */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">9. Contacto</h2>
            <p className="text-white/70 mb-4">
              Para cualquier consulta relacionada con el presente Aviso Legal, puede contactar con
              nosotros a través de:
            </p>
            <div className="bg-white/5 rounded-xl p-6 space-y-2 text-white/70">
              <p><strong className="text-white">Email:</strong> legal@belvi.es</p>
              <p><strong className="text-white">Formulario de contacto:</strong> https://belvi.es/contacto</p>
            </div>
          </section>
        </article>
      </Section>
    </PageLayout>
  )
}
