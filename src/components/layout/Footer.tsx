import React from 'react'
import { Link } from 'react-router-dom'
import { Logo } from '../ui/Logo'
import { Container } from '../ui/Container'
import { ROUTES, CONTACT, BRAND } from '../../lib/constants'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-belvi-dark pt-32 pb-12">
      <Container>
        <div className="grid md:grid-cols-4 gap-16 mb-24">
          <div className="col-span-1 md:col-span-2">
            <Logo className="mb-8" linkToHome />
            <p className="text-white/30 text-sm max-w-sm leading-relaxed">
              Ingeniería de crecimiento para marcas que no temen al futuro. Especialistas en
              sectores Wellness, Pharma y B2B.
            </p>
          </div>

          <div>
            <h4 className="text-white text-[10px] font-bold uppercase tracking-widest mb-6">
              Navegación
            </h4>
            <nav className="flex flex-col gap-3">
              <Link
                to={ROUTES.services}
                className="text-white/40 text-sm hover:text-belvi-peach transition-colors"
              >
                Servicios
              </Link>
              <Link
                to={ROUTES.about}
                className="text-white/40 text-sm hover:text-belvi-peach transition-colors"
              >
                Nosotros
              </Link>
              <Link
                to={ROUTES.contact}
                className="text-white/40 text-sm hover:text-belvi-peach transition-colors"
              >
                Contacto
              </Link>
            </nav>
          </div>

          <div>
            <h4 className="text-white text-[10px] font-bold uppercase tracking-widest mb-6">
              Sedes
            </h4>
            <div className="text-white/40 text-sm space-y-2 mb-8">
              {CONTACT.locations.map((loc) => (
                <p key={loc.city}>
                  {loc.city}, {loc.country}
                </p>
              ))}
            </div>

            <h4 className="text-white text-[10px] font-bold uppercase tracking-widest mb-4">
              Social
            </h4>
            <div className="flex gap-4">
              <a
                href={CONTACT.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/40 text-sm hover:text-belvi-peach transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={CONTACT.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/40 text-sm hover:text-belvi-peach transition-colors"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-6">
          <p className="text-[9px] text-white/10 uppercase tracking-widest">
            © {currentYear} {BRAND.legalName}. All agents engaged.
          </p>
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-[9px] text-white/10 uppercase tracking-widest">
            <Link to={ROUTES.legalNotice} className="hover:text-white transition-colors">
              Aviso Legal
            </Link>
            <Link to={ROUTES.privacyPolicy} className="hover:text-white transition-colors">
              Privacidad
            </Link>
            <Link to={ROUTES.cookiePolicy} className="hover:text-white transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  )
}
