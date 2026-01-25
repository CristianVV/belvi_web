import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Cookie, Settings, X } from 'lucide-react'
import { useCookieConsent, CookiePreferences } from '../../lib/cookies'
import { Button } from '../ui/Button'
import { cn } from '../../lib/utils'
import { ROUTES } from '../../lib/constants'

export function CookieBanner() {
  const { showBanner, acceptAll, rejectAll, acceptSelected, closeBanner, preferences, hasConsented } = useCookieConsent()
  const [showDetails, setShowDetails] = useState(false)
  const [customPrefs, setCustomPrefs] = useState<Partial<CookiePreferences>>({
    analytics: preferences.analytics,
    marketing: preferences.marketing,
  })

  if (!showBanner) return null

  const handleCustomSave = () => {
    acceptSelected(customPrefs)
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center p-4 pointer-events-none">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm pointer-events-auto"
        onClick={hasConsented ? closeBanner : undefined}
      />

      {/* Banner */}
      <div className="relative w-full max-w-2xl bg-belvi-charcoal border border-white/10 rounded-2xl shadow-2xl pointer-events-auto overflow-hidden">
        {/* Close button (only if already consented and just changing preferences) */}
        {hasConsented && (
          <button
            onClick={closeBanner}
            className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        )}

        <div className="p-6">
          {/* Header */}
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-belvi-peach/10 flex items-center justify-center">
              <Cookie size={20} className="text-belvi-peach" />
            </div>
            <div>
              <h3 className="text-white font-bold">Utilizamos cookies</h3>
              <p className="text-white/50 text-sm">Tu privacidad es importante para nosotros</p>
            </div>
          </div>

          {/* Description */}
          <p className="text-white/60 text-sm mb-4">
            Usamos cookies para mejorar tu experiencia, analizar el tráfico y personalizar contenido.
            Puedes aceptar todas, rechazarlas o configurar tus preferencias.{' '}
            <Link
              to={ROUTES.cookiePolicy}
              className="text-belvi-peach hover:underline"
            >
              Más información
            </Link>
          </p>

          {/* Detailed options */}
          {showDetails && (
            <div className="mb-6 space-y-3 p-4 bg-white/5 rounded-xl">
              {/* Necessary - Always on */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white text-sm font-medium">Cookies necesarias</p>
                  <p className="text-white/40 text-xs">Esenciales para el funcionamiento del sitio</p>
                </div>
                <div className="w-12 h-6 rounded-full bg-belvi-peach/30 relative cursor-not-allowed">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-belvi-peach rounded-full" />
                </div>
              </div>

              {/* Analytics */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white text-sm font-medium">Cookies analíticas</p>
                  <p className="text-white/40 text-xs">Nos ayudan a entender cómo usas el sitio</p>
                </div>
                <button
                  onClick={() => setCustomPrefs(p => ({ ...p, analytics: !p.analytics }))}
                  className={cn(
                    'w-12 h-6 rounded-full relative transition-colors',
                    customPrefs.analytics ? 'bg-belvi-peach/30' : 'bg-white/10'
                  )}
                >
                  <div
                    className={cn(
                      'absolute top-1 w-4 h-4 rounded-full transition-all',
                      customPrefs.analytics ? 'right-1 bg-belvi-peach' : 'left-1 bg-white/40'
                    )}
                  />
                </button>
              </div>

              {/* Marketing */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white text-sm font-medium">Cookies de marketing</p>
                  <p className="text-white/40 text-xs">Publicidad personalizada y píxeles de seguimiento</p>
                </div>
                <button
                  onClick={() => setCustomPrefs(p => ({ ...p, marketing: !p.marketing }))}
                  className={cn(
                    'w-12 h-6 rounded-full relative transition-colors',
                    customPrefs.marketing ? 'bg-belvi-peach/30' : 'bg-white/10'
                  )}
                >
                  <div
                    className={cn(
                      'absolute top-1 w-4 h-4 rounded-full transition-all',
                      customPrefs.marketing ? 'right-1 bg-belvi-peach' : 'left-1 bg-white/40'
                    )}
                  />
                </button>
              </div>
            </div>
          )}

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            {showDetails ? (
              <>
                <Button variant="ghost" size="sm" className="flex-1" onClick={() => setShowDetails(false)}>
                  Volver
                </Button>
                <Button variant="secondary" size="sm" className="flex-1" onClick={handleCustomSave}>
                  Guardar preferencias
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  className="flex-1 gap-2"
                  onClick={() => setShowDetails(true)}
                >
                  <Settings size={16} />
                  Configurar
                </Button>
                <Button variant="outline" size="sm" className="flex-1" onClick={rejectAll}>
                  Rechazar
                </Button>
                <Button variant="primary" size="sm" className="flex-1" onClick={acceptAll}>
                  Aceptar todas
                </Button>
              </>
            )}
          </div>

          {/* Legal links */}
          <div className="mt-4 pt-4 border-t border-white/5 flex flex-wrap gap-4 text-xs text-white/30">
            <Link to={ROUTES.legalNotice} className="hover:text-white/50 transition-colors">
              Aviso legal
            </Link>
            <Link to={ROUTES.privacyPolicy} className="hover:text-white/50 transition-colors">
              Protección de datos
            </Link>
            <Link to={ROUTES.cookiePolicy} className="hover:text-white/50 transition-colors">
              Política de cookies
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
