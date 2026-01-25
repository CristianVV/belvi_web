export const BRAND = {
  name: 'Belvi',
  fullName: 'Belvi Digital',
  legalName: 'Belvi Digital SLU y Belvi Digital SAS',
  tagline: 'Del Glow al Growth',
  description: 'AI-First Marketing & Software Engineering Agency',
} as const

export const COLORS = {
  peach: '#E79D85',
  peachLight: '#F3BBA8',
  dark: '#0D0D0D',
  charcoal: '#141414',
} as const

export const ROUTES = {
  home: '/',
  services: '/servicios',
  about: '/nosotros',
  contact: '/contacto',
  // Legal pages
  legalNotice: '/aviso-legal',
  privacyPolicy: '/proteccion-de-datos',
  cookiePolicy: '/politica-de-cookies',
} as const

export const NAV_ITEMS = [
  { label: 'Servicios', href: ROUTES.services },
  { label: 'Nosotros', href: ROUTES.about },
  { label: 'Contacto', href: ROUTES.contact },
] as const

export const CONTACT = {
  email: 'hello@belvi.es',
  phone: '+34 910 XXX XXX',
  whatsapp: '+34 612 XXX XXX',
  locations: [
    { city: 'Madrid', country: 'España', note: 'Sede principal' },
    { city: 'Medellín', country: 'Colombia', note: 'Equipo LATAM' },
  ],
  social: {
    linkedin: 'https://linkedin.com/company/belvi',
    instagram: 'https://instagram.com/belvi.es',
  },
} as const

export const BRANDS = ['MARY KAY', 'SEPHORA', 'NYX', 'URBAN DECAY', 'JADE'] as const

export const STATS = [
  { value: '50+', label: 'productos lanzados', description: 'apps, webs y sistemas de IA' },
  { value: '+300', label: 'leads mensuales', description: 'de media para nuestros clientes' },
  { value: '24/7', label: 'agentes de IA activos', description: 'atención autónoma sin pausa' },
  { value: '10+', label: 'años de experiencia', description: 'en belleza, salud y pharma' },
] as const
