import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Home, Services, About, Contact, LegalNotice, PrivacyPolicy, CookiePolicy } from './pages'
import { BelviaWidget, CookieBanner, TrackingScripts } from './components/features'
import { CookieConsentProvider } from './lib/cookies'
import { ROUTES } from './lib/constants'

function App() {
  return (
    <CookieConsentProvider>
      <BrowserRouter>
        <Routes>
          <Route path={ROUTES.home} element={<Home />} />
          <Route path={ROUTES.services} element={<Services />} />
          <Route path={ROUTES.about} element={<About />} />
          <Route path={ROUTES.contact} element={<Contact />} />
          {/* Legal pages */}
          <Route path={ROUTES.legalNotice} element={<LegalNotice />} />
          <Route path={ROUTES.privacyPolicy} element={<PrivacyPolicy />} />
          <Route path={ROUTES.cookiePolicy} element={<CookiePolicy />} />
        </Routes>
        <BelviaWidget />
        <CookieBanner />
        <TrackingScripts />
      </BrowserRouter>
    </CookieConsentProvider>
  )
}

export default App
