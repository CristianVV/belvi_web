import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react'

// Cookie consent categories
export type CookieCategory = 'necessary' | 'analytics' | 'marketing'

export interface CookiePreferences {
  necessary: boolean // Always true, can't be disabled
  analytics: boolean
  marketing: boolean
}

export interface CookieConsentContextType {
  preferences: CookiePreferences
  hasConsented: boolean
  showBanner: boolean
  acceptAll: () => void
  rejectAll: () => void
  acceptSelected: (categories: Partial<CookiePreferences>) => void
  openPreferences: () => void
  closeBanner: () => void
}

const COOKIE_CONSENT_KEY = 'belvi_cookie_consent'
const COOKIE_PREFERENCES_KEY = 'belvi_cookie_preferences'

const defaultPreferences: CookiePreferences = {
  necessary: true,
  analytics: false,
  marketing: false,
}

const CookieConsentContext = createContext<CookieConsentContextType | undefined>(undefined)

export function useCookieConsent() {
  const context = useContext(CookieConsentContext)
  if (!context) {
    throw new Error('useCookieConsent must be used within a CookieConsentProvider')
  }
  return context
}

// Helper to check if a specific category is accepted
export function useHasConsent(category: CookieCategory): boolean {
  const { preferences, hasConsented } = useCookieConsent()
  if (category === 'necessary') return true
  return hasConsented && preferences[category]
}

interface CookieConsentProviderProps {
  children: ReactNode
}

export function CookieConsentProvider({ children }: CookieConsentProviderProps) {
  const [preferences, setPreferences] = useState<CookiePreferences>(defaultPreferences)
  const [hasConsented, setHasConsented] = useState(false)
  const [showBanner, setShowBanner] = useState(false)

  // Load saved preferences on mount
  useEffect(() => {
    const savedConsent = localStorage.getItem(COOKIE_CONSENT_KEY)
    const savedPreferences = localStorage.getItem(COOKIE_PREFERENCES_KEY)

    if (savedConsent === 'true' && savedPreferences) {
      try {
        const parsed = JSON.parse(savedPreferences) as CookiePreferences
        setPreferences({ ...parsed, necessary: true })
        setHasConsented(true)
        setShowBanner(false)
      } catch {
        // Invalid saved data, show banner
        setShowBanner(true)
      }
    } else {
      // No consent given yet, show banner
      setShowBanner(true)
    }
  }, [])

  const savePreferences = useCallback((newPreferences: CookiePreferences) => {
    localStorage.setItem(COOKIE_CONSENT_KEY, 'true')
    localStorage.setItem(COOKIE_PREFERENCES_KEY, JSON.stringify(newPreferences))
    setPreferences(newPreferences)
    setHasConsented(true)
    setShowBanner(false)

    // Dispatch event for tracking scripts to react
    window.dispatchEvent(new CustomEvent('cookieConsentChanged', { detail: newPreferences }))
  }, [])

  const acceptAll = useCallback(() => {
    savePreferences({
      necessary: true,
      analytics: true,
      marketing: true,
    })
  }, [savePreferences])

  const rejectAll = useCallback(() => {
    savePreferences({
      necessary: true,
      analytics: false,
      marketing: false,
    })
  }, [savePreferences])

  const acceptSelected = useCallback((categories: Partial<CookiePreferences>) => {
    savePreferences({
      necessary: true,
      analytics: categories.analytics ?? false,
      marketing: categories.marketing ?? false,
    })
  }, [savePreferences])

  const openPreferences = useCallback(() => {
    setShowBanner(true)
  }, [])

  const closeBanner = useCallback(() => {
    setShowBanner(false)
  }, [])

  return (
    <CookieConsentContext.Provider
      value={{
        preferences,
        hasConsented,
        showBanner,
        acceptAll,
        rejectAll,
        acceptSelected,
        openPreferences,
        closeBanner,
      }}
    >
      {children}
    </CookieConsentContext.Provider>
  )
}
