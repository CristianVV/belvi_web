import React from 'react'
import { Link } from 'react-router-dom'
import { PageLayout } from '../components/layout'
import { Section } from '../components/ui/Section'
import { BRAND, ROUTES } from '../lib/constants'

export function PrivacyPolicy() {
  const currentYear = new Date().getFullYear()

  return (
    <PageLayout>
      <Section padding="xl" className="pt-40 bg-belvi-dark">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white tracking-tighter mb-6">
            Protección de Datos
          </h1>
          <p className="text-white/60 text-sm">
            Política de Privacidad conforme al RGPD | Última actualización: Enero {currentYear}
          </p>
        </div>
      </Section>

      <Section padding="lg" className="bg-belvi-charcoal">
        <article className="max-w-3xl mx-auto prose prose-invert prose-sm">
          {/* Introducción */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">1. Introducción</h2>
            <p className="text-white/70 mb-4">
              En {BRAND.fullName} nos comprometemos a proteger tu privacidad. Esta Política de Privacidad
              explica cómo recopilamos, usamos, almacenamos y protegemos tus datos personales cuando
              visitas nuestro sitio web o utilizas nuestros servicios.
            </p>
            <p className="text-white/70">
              Esta política cumple con el Reglamento General de Protección de Datos (RGPD) de la Unión
              Europea (Reglamento UE 2016/679) y la Ley Orgánica 3/2018, de 5 de diciembre, de Protección
              de Datos Personales y garantía de los derechos digitales (LOPDGDD).
            </p>
          </section>

          {/* Responsable del tratamiento */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">2. Responsable del Tratamiento</h2>
            <div className="bg-white/5 rounded-xl p-6 space-y-3 text-white/70">
              <p><strong className="text-white">Responsables:</strong> Belvi Digital SLU y Belvi Digital SAS</p>
              <p><strong className="text-white">CIF:</strong> ESB87301958</p>
              <p><strong className="text-white">Dirección:</strong> C. Valgrande, 22, 28108 Alcobendas, Madrid</p>
              <p><strong className="text-white">Email de contacto:</strong> privacidad@belvi.es</p>
              <p><strong className="text-white">Delegado de Protección de Datos:</strong> gdpr@belvi.es</p>
            </div>
          </section>

          {/* Datos que recopilamos */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">3. Datos que Recopilamos</h2>
            <p className="text-white/70 mb-4">Recopilamos diferentes tipos de información:</p>

            <h3 className="text-xl font-bold text-white mb-3">3.1 Datos proporcionados directamente por ti</h3>
            <ul className="list-disc list-inside text-white/70 space-y-2 ml-4 mb-6">
              <li><strong className="text-white/90">Datos de identificación:</strong> nombre, apellidos, email, teléfono.</li>
              <li><strong className="text-white/90">Datos profesionales:</strong> empresa, cargo, sector de actividad.</li>
              <li><strong className="text-white/90">Datos del proyecto:</strong> tipo de proyecto, presupuesto estimado, plazos.</li>
              <li><strong className="text-white/90">Comunicaciones:</strong> mensajes enviados a través de formularios de contacto o chatbot.</li>
            </ul>

            <h3 className="text-xl font-bold text-white mb-3">3.2 Datos recopilados automáticamente</h3>
            <ul className="list-disc list-inside text-white/70 space-y-2 ml-4 mb-4">
              <li><strong className="text-white/90">Datos técnicos:</strong> dirección IP, tipo de navegador, sistema operativo, dispositivo.</li>
              <li><strong className="text-white/90">Datos de navegación:</strong> páginas visitadas, tiempo de permanencia, origen del tráfico.</li>
              <li><strong className="text-white/90">Cookies:</strong> según lo descrito en nuestra <Link to={ROUTES.cookiePolicy} className="text-belvi-peach hover:underline">Política de Cookies</Link>.</li>
            </ul>
          </section>

          {/* Finalidades */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">4. Finalidades del Tratamiento</h2>
            <p className="text-white/70 mb-4">Utilizamos tus datos para las siguientes finalidades:</p>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-white/70 mb-4">
                <thead className="text-white bg-white/5">
                  <tr>
                    <th className="text-left p-3 rounded-tl-lg">Finalidad</th>
                    <th className="text-left p-3">Base Legal</th>
                    <th className="text-left p-3 rounded-tr-lg">Conservación</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  <tr>
                    <td className="p-3">Responder a consultas y solicitudes</td>
                    <td className="p-3">Consentimiento</td>
                    <td className="p-3">3 años</td>
                  </tr>
                  <tr>
                    <td className="p-3">Gestionar relaciones comerciales</td>
                    <td className="p-3">Ejecución de contrato</td>
                    <td className="p-3">Duración del contrato + 5 años</td>
                  </tr>
                  <tr>
                    <td className="p-3">Enviar comunicaciones comerciales</td>
                    <td className="p-3">Consentimiento</td>
                    <td className="p-3">Hasta revocación</td>
                  </tr>
                  <tr>
                    <td className="p-3">Mejorar nuestros servicios</td>
                    <td className="p-3">Interés legítimo</td>
                    <td className="p-3">2 años</td>
                  </tr>
                  <tr>
                    <td className="p-3">Cumplimiento legal</td>
                    <td className="p-3">Obligación legal</td>
                    <td className="p-3">Según normativa aplicable</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Comunicación de datos */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">5. Comunicación de Datos a Terceros</h2>
            <p className="text-white/70 mb-4">
              Tus datos podrán ser comunicados a los siguientes terceros:
            </p>
            <ul className="list-disc list-inside text-white/70 space-y-2 ml-4 mb-4">
              <li><strong className="text-white/90">Proveedores de servicios:</strong> hosting, email marketing, CRM, analytics (siempre con contratos de encargado de tratamiento).</li>
              <li><strong className="text-white/90">Administraciones públicas:</strong> cuando exista obligación legal.</li>
              <li><strong className="text-white/90">Entidades del grupo:</strong> Belvi Digital SLU (España) y Belvi Digital SAS (Colombia).</li>
            </ul>
            <p className="text-white/70">
              No vendemos ni compartimos tus datos personales con terceros para fines comerciales ajenos
              a los descritos en esta política.
            </p>
          </section>

          {/* Transferencias internacionales */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">6. Transferencias Internacionales</h2>
            <p className="text-white/70 mb-4">
              Algunos de nuestros proveedores de servicios pueden estar ubicados fuera del Espacio
              Económico Europeo. En estos casos, garantizamos que:
            </p>
            <ul className="list-disc list-inside text-white/70 space-y-2 ml-4">
              <li>El país de destino cuenta con una decisión de adecuación de la Comisión Europea.</li>
              <li>Existen cláusulas contractuales tipo aprobadas por la Comisión Europea.</li>
              <li>El proveedor está adherido al marco Privacy Framework EU-US (cuando aplique).</li>
            </ul>
          </section>

          {/* Derechos */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">7. Tus Derechos</h2>
            <p className="text-white/70 mb-4">
              El RGPD te otorga los siguientes derechos sobre tus datos personales:
            </p>

            <div className="grid gap-4 mb-6">
              <div className="bg-white/5 rounded-xl p-4">
                <h4 className="text-white font-medium mb-1">Derecho de acceso</h4>
                <p className="text-white/60 text-sm">Obtener confirmación de si tratamos tus datos y acceder a ellos.</p>
              </div>
              <div className="bg-white/5 rounded-xl p-4">
                <h4 className="text-white font-medium mb-1">Derecho de rectificación</h4>
                <p className="text-white/60 text-sm">Corregir datos inexactos o completar datos incompletos.</p>
              </div>
              <div className="bg-white/5 rounded-xl p-4">
                <h4 className="text-white font-medium mb-1">Derecho de supresión ("derecho al olvido")</h4>
                <p className="text-white/60 text-sm">Solicitar la eliminación de tus datos cuando ya no sean necesarios.</p>
              </div>
              <div className="bg-white/5 rounded-xl p-4">
                <h4 className="text-white font-medium mb-1">Derecho de oposición</h4>
                <p className="text-white/60 text-sm">Oponerte al tratamiento de tus datos en determinadas circunstancias.</p>
              </div>
              <div className="bg-white/5 rounded-xl p-4">
                <h4 className="text-white font-medium mb-1">Derecho de limitación</h4>
                <p className="text-white/60 text-sm">Solicitar que limitemos el tratamiento de tus datos.</p>
              </div>
              <div className="bg-white/5 rounded-xl p-4">
                <h4 className="text-white font-medium mb-1">Derecho a la portabilidad</h4>
                <p className="text-white/60 text-sm">Recibir tus datos en un formato estructurado y de uso común.</p>
              </div>
            </div>

            <p className="text-white/70 mb-4">
              Para ejercer estos derechos, envía un email a <strong className="text-belvi-peach">privacidad@belvi.es</strong> indicando
              tu nombre completo, el derecho que deseas ejercer y una copia de tu DNI o documento identificativo.
            </p>
            <p className="text-white/70">
              Si consideras que tus derechos no han sido debidamente atendidos, puedes presentar una
              reclamación ante la Agencia Española de Protección de Datos (AEPD) en{' '}
              <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer" className="text-belvi-peach hover:underline">
                www.aepd.es
              </a>.
            </p>
          </section>

          {/* Seguridad */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">8. Medidas de Seguridad</h2>
            <p className="text-white/70 mb-4">
              Implementamos medidas técnicas y organizativas apropiadas para proteger tus datos:
            </p>
            <ul className="list-disc list-inside text-white/70 space-y-2 ml-4">
              <li>Cifrado SSL/TLS en todas las comunicaciones.</li>
              <li>Acceso restringido a datos personales solo a personal autorizado.</li>
              <li>Sistemas de backup y recuperación de datos.</li>
              <li>Monitorización y detección de accesos no autorizados.</li>
              <li>Formación continua del personal en protección de datos.</li>
            </ul>
          </section>

          {/* Menores */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">9. Menores de Edad</h2>
            <p className="text-white/70">
              Nuestros servicios están dirigidos a profesionales y empresas. No recopilamos
              intencionadamente datos de menores de 16 años. Si eres padre, madre o tutor y crees
              que tu hijo nos ha proporcionado datos personales, contacta con nosotros en
              privacidad@belvi.es para que podamos eliminarlos.
            </p>
          </section>

          {/* Actualizaciones */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">10. Actualizaciones de esta Política</h2>
            <p className="text-white/70">
              Podemos actualizar esta Política de Privacidad periódicamente. Cuando realicemos cambios
              significativos, te lo notificaremos a través de nuestro sitio web o por email. Te
              recomendamos revisar esta página regularmente para estar informado de cualquier cambio.
            </p>
          </section>

          {/* Contacto */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">11. Contacto</h2>
            <p className="text-white/70 mb-4">
              Para cualquier consulta sobre esta Política de Privacidad o el tratamiento de tus datos:
            </p>
            <div className="bg-white/5 rounded-xl p-6 space-y-2 text-white/70">
              <p><strong className="text-white">Email general:</strong> privacidad@belvi.es</p>
              <p><strong className="text-white">Delegado de Protección de Datos:</strong> gdpr@belvi.es</p>
              <p><strong className="text-white">Dirección postal:</strong> C. Valgrande, 22, 28108 Alcobendas, Madrid</p>
            </div>
          </section>
        </article>
      </Section>
    </PageLayout>
  )
}
