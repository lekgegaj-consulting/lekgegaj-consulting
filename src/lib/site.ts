export const base = 'https://lekgegaj-consulting.com'
export const pages = ['home', 'about', 'services', 'contact'] as const
export type Page = (typeof pages)[number]
export type Lang = 'en' | 'sq'
export const path = (lang: Lang, page: Page) =>
  (lang === 'sq' ? '/sq' : '') + (page === 'home' ? '' : '/' + page) || '/'
export const phone = 'tel:+355682082624'
export const whatsapp = 'https://wa.me/355682082624'
export const email = 'info@lekgegaj-consulting.com'
export const point = '41.315067,19.445697'
export const maps = 'https://www.google.com/maps?q=' + point
export const directions =
  'https://www.google.com/maps/dir/?api=1&destination=' + point
export const names = {
  en: {
    home: 'Home',
    services: 'Services',
    about: 'About Us',
    contact: 'Contact',
  },
  sq: {
    home: 'Kreu',
    services: 'Shërbimet',
    about: 'Rreth nesh',
    contact: 'Kontakt',
  },
}
