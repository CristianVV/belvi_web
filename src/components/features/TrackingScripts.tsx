import { useEffect } from 'react'
import { useHasConsent } from '../../lib/cookies'

/**
 * TrackingScripts Component
 *
 * This component handles the loading of analytics and marketing scripts
 * based on user cookie consent. Scripts will ONLY load if the user has
 * accepted the corresponding cookie category.
 *
 * HOW TO USE:
 * 1. Paste your analytics scripts (GA4, etc.) in the loadAnalyticsScripts() function
 * 2. Paste your marketing pixels (Meta, TikTok, etc.) in the loadMarketingScripts() function
 * 3. The scripts will automatically load/not load based on user consent
 *
 * IMPORTANT: Do not add tracking scripts directly to index.html
 * Always add them through this component to ensure GDPR compliance.
 */

// =============================================================================
// ANALYTICS SCRIPTS (Google Analytics, Plausible, Hotjar, etc.)
// =============================================================================
function loadAnalyticsScripts() {
  // ---------------------------------------------
  // GOOGLE ANALYTICS 4 (GA4)
  // Uncomment and replace GA_MEASUREMENT_ID with your actual ID
  // ---------------------------------------------
  /*
  const GA_MEASUREMENT_ID = 'G-XXXXXXXXXX'

  // Load gtag script
  const gtagScript = document.createElement('script')
  gtagScript.async = true
  gtagScript.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`
  document.head.appendChild(gtagScript)

  // Initialize gtag
  window.dataLayer = window.dataLayer || []
  function gtag(...args: any[]) {
    window.dataLayer.push(args)
  }
  gtag('js', new Date())
  gtag('config', GA_MEASUREMENT_ID, {
    anonymize_ip: true,
    cookie_flags: 'SameSite=None;Secure'
  })
  */

  // ---------------------------------------------
  // PLAUSIBLE ANALYTICS
  // Uncomment and replace with your domain
  // ---------------------------------------------
  /*
  const plausibleScript = document.createElement('script')
  plausibleScript.defer = true
  plausibleScript.dataset.domain = 'belvi.es'
  plausibleScript.src = 'https://plausible.io/js/script.js'
  document.head.appendChild(plausibleScript)
  */

  // ---------------------------------------------
  // HOTJAR
  // Uncomment and replace HOTJAR_ID
  // ---------------------------------------------
  /*
  const HOTJAR_ID = 'XXXXXXX'
  const hjScript = document.createElement('script')
  hjScript.innerHTML = `
    (function(h,o,t,j,a,r){
      h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
      h._hjSettings={hjid:${HOTJAR_ID},hjsv:6};
      a=o.getElementsByTagName('head')[0];
      r=o.createElement('script');r.async=1;
      r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
      a.appendChild(r);
    })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
  `
  document.head.appendChild(hjScript)
  */

  console.log('[Belvi] Analytics scripts loaded (consent given)')
}

// =============================================================================
// MARKETING SCRIPTS (Meta Pixel, TikTok Pixel, LinkedIn, etc.)
// =============================================================================
function loadMarketingScripts() {
  // ---------------------------------------------
  // META (FACEBOOK) PIXEL
  // Uncomment and replace PIXEL_ID
  // ---------------------------------------------
  /*
  const META_PIXEL_ID = 'XXXXXXXXXXXXXXX'

  const metaScript = document.createElement('script')
  metaScript.innerHTML = `
    !function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window, document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', '${META_PIXEL_ID}');
    fbq('track', 'PageView');
  `
  document.head.appendChild(metaScript)

  // Meta Pixel noscript fallback
  const metaNoscript = document.createElement('noscript')
  metaNoscript.innerHTML = `<img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1"/>`
  document.body.appendChild(metaNoscript)
  */

  // ---------------------------------------------
  // TIKTOK PIXEL
  // Uncomment and replace TIKTOK_PIXEL_ID
  // ---------------------------------------------
  /*
  const TIKTOK_PIXEL_ID = 'XXXXXXXXXX'

  const tiktokScript = document.createElement('script')
  tiktokScript.innerHTML = `
    !function (w, d, t) {
      w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var i="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=i,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};var o=document.createElement("script");o.type="text/javascript",o.async=!0,o.src=i+"?sdkid="+e+"&lib="+t;var a=document.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};
      ttq.load('${TIKTOK_PIXEL_ID}');
      ttq.page();
    }(window, document, 'ttq');
  `
  document.head.appendChild(tiktokScript)
  */

  // ---------------------------------------------
  // LINKEDIN INSIGHT TAG
  // Uncomment and replace LINKEDIN_PARTNER_ID
  // ---------------------------------------------
  /*
  const LINKEDIN_PARTNER_ID = 'XXXXXXX'

  const linkedinScript = document.createElement('script')
  linkedinScript.innerHTML = `
    _linkedin_partner_id = "${LINKEDIN_PARTNER_ID}";
    window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
    window._linkedin_data_partner_ids.push(_linkedin_partner_id);
    (function(l) {
      if (!l){window.lintrk = function(a,b){window.lintrk.q.push([a,b])};
      window.lintrk.q=[]}
      var s = document.getElementsByTagName("script")[0];
      var b = document.createElement("script");
      b.type = "text/javascript";b.async = true;
      b.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js";
      s.parentNode.insertBefore(b, s);})(window.lintrk);
  `
  document.head.appendChild(linkedinScript)

  // LinkedIn noscript fallback
  const linkedinNoscript = document.createElement('noscript')
  linkedinNoscript.innerHTML = `<img height="1" width="1" style="display:none;" alt="" src="https://px.ads.linkedin.com/collect/?pid=${LINKEDIN_PARTNER_ID}&fmt=gif" />`
  document.body.appendChild(linkedinNoscript)
  */

  // ---------------------------------------------
  // GOOGLE ADS CONVERSION TRACKING
  // Uncomment and replace with your conversion ID
  // ---------------------------------------------
  /*
  const GOOGLE_ADS_ID = 'AW-XXXXXXXXX'

  const gadsScript = document.createElement('script')
  gadsScript.async = true
  gadsScript.src = `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`
  document.head.appendChild(gadsScript)

  window.dataLayer = window.dataLayer || []
  function gtag(...args: any[]) {
    window.dataLayer.push(args)
  }
  gtag('js', new Date())
  gtag('config', GOOGLE_ADS_ID)
  */

  console.log('[Belvi] Marketing scripts loaded (consent given)')
}

// =============================================================================
// COMPONENT - DO NOT MODIFY BELOW THIS LINE
// =============================================================================
export function TrackingScripts() {
  const hasAnalyticsConsent = useHasConsent('analytics')
  const hasMarketingConsent = useHasConsent('marketing')

  // Load analytics scripts when consent is given
  useEffect(() => {
    if (hasAnalyticsConsent) {
      loadAnalyticsScripts()
    }
  }, [hasAnalyticsConsent])

  // Load marketing scripts when consent is given
  useEffect(() => {
    if (hasMarketingConsent) {
      loadMarketingScripts()
    }
  }, [hasMarketingConsent])

  // This component doesn't render anything
  return null
}

// Declare global types for tracking scripts
declare global {
  interface Window {
    dataLayer: any[]
    fbq: any
    ttq: any
    lintrk: any
    hj: any
    _hjSettings: any
  }
}
