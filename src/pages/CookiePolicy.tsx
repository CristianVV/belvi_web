import React from 'react'
import { Link } from 'react-router-dom'
import { PageLayout } from '../components/layout'
import { Section } from '../components/ui/Section'
import { Button } from '../components/ui/Button'
import { BRAND, ROUTES } from '../lib/constants'
import { useCookieConsent } from '../lib/cookies'

export function CookiePolicy() {
  const currentYear = new Date().getFullYear()
  const { openPreferences } = useCookieConsent()

  return (
    <PageLayout>
      <Section padding="xl" className="pt-40 bg-belvi-dark">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white tracking-tighter mb-6">
            Política de Cookies
          </h1>
          <p className="text-white/60 text-sm">
            Última actualización: Enero {currentYear}
          </p>
        </div>
      </Section>

      <Section padding="lg" className="bg-belvi-charcoal">
        <article className="max-w-3xl mx-auto prose prose-invert prose-sm">
          {/* Qué son las cookies */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">1. ¿Qué son las cookies?</h2>
            <p className="text-white/70 mb-4">
              Las cookies son pequeños archivos de texto que los sitios web almacenan en tu dispositivo
              (ordenador, tablet o móvil) cuando los visitas. Su función principal es recordar tus
              preferencias, mejorar tu experiencia de navegación y ayudarnos a entender cómo usas
              nuestro sitio web.
            </p>
            <p className="text-white/70">
              Las cookies no pueden dañar tu dispositivo ni acceder a información personal que no les
              hayas proporcionado voluntariamente.
            </p>
          </section>

          {/* Gestión de preferencias */}
          <section className="mb-12 bg-belvi-peach/10 rounded-2xl p-6">
            <h2 className="text-xl font-bold text-white mb-3">Gestiona tus preferencias</h2>
            <p className="text-white/70 mb-4">
              Puedes modificar tus preferencias de cookies en cualquier momento haciendo clic en el
              siguiente botón:
            </p>
            <Button variant="primary" size="sm" onClick={openPreferences}>
              Configurar cookies
            </Button>
          </section>

          {/* Tipos de cookies */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">2. Tipos de Cookies que Utilizamos</h2>

            {/* Cookies necesarias */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                <span className="w-3 h-3 bg-green-500 rounded-full" />
                Cookies Necesarias (Siempre activas)
              </h3>
              <p className="text-white/70 mb-4">
                Estas cookies son esenciales para el funcionamiento del sitio web. Sin ellas, no podrías
                navegar correctamente ni usar funcionalidades básicas como el formulario de contacto.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-white/70 mb-4">
                  <thead className="text-white bg-white/5">
                    <tr>
                      <th className="text-left p-3">Cookie</th>
                      <th className="text-left p-3">Propósito</th>
                      <th className="text-left p-3">Duración</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    <tr>
                      <td className="p-3 font-mono text-xs">belvi_cookie_consent</td>
                      <td className="p-3">Recuerda si has aceptado o rechazado cookies</td>
                      <td className="p-3">1 año</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-mono text-xs">belvi_cookie_preferences</td>
                      <td className="p-3">Guarda tus preferencias específicas de cookies</td>
                      <td className="p-3">1 año</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Cookies analíticas */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                <span className="w-3 h-3 bg-blue-500 rounded-full" />
                Cookies Analíticas (Opcionales)
              </h3>
              <p className="text-white/70 mb-4">
                Nos ayudan a entender cómo los visitantes interactúan con el sitio web, recopilando
                información de forma anónima. Esto nos permite mejorar continuamente la experiencia
                de usuario.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-white/70 mb-4">
                  <thead className="text-white bg-white/5">
                    <tr>
                      <th className="text-left p-3">Cookie</th>
                      <th className="text-left p-3">Proveedor</th>
                      <th className="text-left p-3">Propósito</th>
                      <th className="text-left p-3">Duración</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    <tr>
                      <td className="p-3 font-mono text-xs">_ga</td>
                      <td className="p-3">Google Analytics</td>
                      <td className="p-3">Distingue usuarios únicos</td>
                      <td className="p-3">2 años</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-mono text-xs">_ga_*</td>
                      <td className="p-3">Google Analytics</td>
                      <td className="p-3">Mantiene el estado de la sesión</td>
                      <td className="p-3">2 años</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-mono text-xs">_gid</td>
                      <td className="p-3">Google Analytics</td>
                      <td className="p-3">Distingue usuarios</td>
                      <td className="p-3">24 horas</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-white/50 text-sm italic">
                Nota: Las cookies analíticas específicas pueden variar. Esta tabla se actualizará cuando
                se configuren las herramientas de análisis.
              </p>
            </div>

            {/* Cookies de marketing */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                <span className="w-3 h-3 bg-purple-500 rounded-full" />
                Cookies de Marketing (Opcionales)
              </h3>
              <p className="text-white/70 mb-4">
                Estas cookies se utilizan para rastrear a los visitantes a través de los sitios web con
                el fin de mostrar anuncios relevantes y personalizados. También permiten medir la
                efectividad de las campañas publicitarias.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-white/70 mb-4">
                  <thead className="text-white bg-white/5">
                    <tr>
                      <th className="text-left p-3">Cookie</th>
                      <th className="text-left p-3">Proveedor</th>
                      <th className="text-left p-3">Propósito</th>
                      <th className="text-left p-3">Duración</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    <tr>
                      <td className="p-3 font-mono text-xs">_fbp</td>
                      <td className="p-3">Meta (Facebook)</td>
                      <td className="p-3">Seguimiento de conversiones y remarketing</td>
                      <td className="p-3">3 meses</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-mono text-xs">_fbc</td>
                      <td className="p-3">Meta (Facebook)</td>
                      <td className="p-3">Almacena el clic ID del último clic en anuncio</td>
                      <td className="p-3">3 meses</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-mono text-xs">_ttp</td>
                      <td className="p-3">TikTok</td>
                      <td className="p-3">Seguimiento de conversiones</td>
                      <td className="p-3">13 meses</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-mono text-xs">li_sugr</td>
                      <td className="p-3">LinkedIn</td>
                      <td className="p-3">Seguimiento de conversiones</td>
                      <td className="p-3">3 meses</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-white/50 text-sm italic">
                Nota: Las cookies de marketing específicas dependerán de las plataformas publicitarias
                que utilicemos. Esta tabla se actualizará según corresponda.
              </p>
            </div>
          </section>

          {/* Cómo controlamos las cookies */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">3. Cómo Controlar las Cookies</h2>

            <h3 className="text-xl font-bold text-white mb-3">3.1 A través de nuestro banner de cookies</h3>
            <p className="text-white/70 mb-6">
              Cuando visitas nuestro sitio por primera vez, aparece un banner donde puedes aceptar o
              rechazar cookies. También puedes acceder en cualquier momento a la configuración
              haciendo clic en{' '}
              <button onClick={openPreferences} className="text-belvi-peach hover:underline">
                Configurar cookies
              </button>
              .
            </p>

            <h3 className="text-xl font-bold text-white mb-3">3.2 A través de tu navegador</h3>
            <p className="text-white/70 mb-4">
              La mayoría de navegadores permiten gestionar las cookies a través de sus ajustes. Aquí
              tienes los enlaces a las instrucciones de los navegadores más comunes:
            </p>
            <ul className="list-disc list-inside text-white/70 space-y-2 ml-4 mb-4">
              <li>
                <a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="text-belvi-peach hover:underline">
                  Google Chrome
                </a>
              </li>
              <li>
                <a href="https://support.mozilla.org/es/kb/habilitar-y-deshabilitar-cookies-sitios-web-rastrear-preferencias" target="_blank" rel="noopener noreferrer" className="text-belvi-peach hover:underline">
                  Mozilla Firefox
                </a>
              </li>
              <li>
                <a href="https://support.apple.com/es-es/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-belvi-peach hover:underline">
                  Safari
                </a>
              </li>
              <li>
                <a href="https://support.microsoft.com/es-es/microsoft-edge/eliminar-las-cookies-en-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer" className="text-belvi-peach hover:underline">
                  Microsoft Edge
                </a>
              </li>
            </ul>
            <p className="text-white/70 text-sm italic">
              Ten en cuenta que bloquear todas las cookies puede afectar al funcionamiento correcto
              de algunos sitios web, incluido el nuestro.
            </p>
          </section>

          {/* Proveedores externos */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">4. Proveedores Externos</h2>
            <p className="text-white/70 mb-4">
              Utilizamos servicios de terceros que pueden establecer sus propias cookies. Puedes
              consultar sus políticas de privacidad:
            </p>
            <ul className="list-disc list-inside text-white/70 space-y-2 ml-4">
              <li>
                <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-belvi-peach hover:underline">
                  Google (Analytics, Ads)
                </a>
              </li>
              <li>
                <a href="https://www.facebook.com/privacy/explanation" target="_blank" rel="noopener noreferrer" className="text-belvi-peach hover:underline">
                  Meta (Facebook, Instagram)
                </a>
              </li>
              <li>
                <a href="https://www.tiktok.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-belvi-peach hover:underline">
                  TikTok
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-belvi-peach hover:underline">
                  LinkedIn
                </a>
              </li>
            </ul>
          </section>

          {/* Actualizaciones */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">5. Actualizaciones de esta Política</h2>
            <p className="text-white/70">
              Podemos actualizar esta Política de Cookies cuando añadamos o eliminemos cookies, o
              cuando cambien nuestros proveedores. Te recomendamos revisar esta página periódicamente.
              La fecha de última actualización aparece al inicio de este documento.
            </p>
          </section>

          {/* Más información */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">6. Más Información</h2>
            <p className="text-white/70 mb-4">
              Para más información sobre cómo tratamos tus datos personales, consulta nuestra{' '}
              <Link to={ROUTES.privacyPolicy} className="text-belvi-peach hover:underline">
                Política de Privacidad
              </Link>
              .
            </p>
            <p className="text-white/70">
              Si tienes cualquier pregunta sobre nuestra Política de Cookies, puedes contactarnos en:{' '}
              <a href="mailto:privacidad@belvi.es" className="text-belvi-peach hover:underline">
                privacidad@belvi.es
              </a>
            </p>
          </section>

          {/* Contacto */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">7. Contacto</h2>
            <div className="bg-white/5 rounded-xl p-6 space-y-2 text-white/70">
              <p><strong className="text-white">Responsables:</strong> Belvi Digital SLU y Belvi Digital SAS</p>
              <p><strong className="text-white">Email:</strong> privacidad@belvi.es</p>
              <p><strong className="text-white">Sitio web:</strong> https://belvi.es</p>
            </div>
          </section>
        </article>
      </Section>
    </PageLayout>
  )
}
