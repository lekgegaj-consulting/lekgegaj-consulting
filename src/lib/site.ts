export const base = 'https://lekgegaj-consulting.com'
export const menu = [
  'home',
  'about',
  'services',
  'insights',
  'contact',
] as const
export const pages = [...menu, 'privacy', 'disclaimer'] as const
export type Page = (typeof pages)[number]
export type Lang = 'sq' | 'en'
export const names = {
  sq: {
    home: 'Kreu',
    about: 'Rreth nesh',
    services: 'Shërbimet',
    insights: 'Botime',
    contact: 'Kontakt',
    privacy: 'Politika e privatësisë',
    disclaimer: 'Njoftim ligjor',
  },
  en: {
    home: 'Home',
    about: 'About Us',
    services: 'Services',
    insights: 'Insights',
    contact: 'Contacts',
    privacy: 'Privacy Policy',
    disclaimer: 'Legal Disclaimer',
  },
}
export const path = (lang: Lang, page: Page, slug?: string) =>
  (lang === 'en' ? '/en' : '') +
    (page === 'home' ? '' : '/' + page) +
    (slug ? '/' + slug : '') || '/'
const number = '+355 68 208 2624'
const digits = number.split(' ').join('')
const maps = 'https://maps.app.goo.gl/ZRK2S3A5cnPcEV3Y7'
export const office = {
  company: 'Lekgegaj Consulting',
  person: 'Pjerin Lekgegaj',
  number,
  phone: 'tel:' + digits,
  whatsapp: 'https://wa.me/' + digits.slice(1),
  email: 'lekgegaj.consulting@gmail.com',
  city: 'Durrës',
  zip: '2001',
  country: 'AL',
  maps,
  // The owner link is the only verified destination. The embed shows the surrounding block.
  directions: maps,
  area: 'https://maps.google.com/maps?ll=41.315167,19.445699&z=17&output=embed',
  address: { sq: 'Durrës 2001, Shqipëri', en: 'Durrës 2001, Albania' },
}
export const consult = { sq: 'Kërkoni konsultë', en: 'Book a Consultation' }
export const request = (l: Lang) =>
  office.whatsapp +
  '?text=' +
  encodeURIComponent(
    l === 'sq'
      ? 'Përshëndetje! Dëshiroj të caktoj një konsultë. Kur jeni të lirë?'
      : 'Hello, I would like to request a consultation. When are you available?',
  )
