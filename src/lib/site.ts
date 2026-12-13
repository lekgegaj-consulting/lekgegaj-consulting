export const base = 'https://lekgegaj-consulting.com'
export const pages = ['home', 'about', 'services', 'insights', 'contact', 'privacy', 'disclaimer'] as const
export type Page = (typeof pages)[number]
export type Lang = 'en' | 'sq'
export const path = (lang: Lang, page: Page) =>
  (lang === 'sq' ? '/sq' : page === 'home' ? '/en' : '') + (page === 'home' ? '' : '/' + page)
export const phone = 'tel:+355682082624'
export const whatsapp = 'https://wa.me/355682082624'
export const email = 'lekgegaj.consulting@gmail.com'
export const point = '41.315067,19.445697'
export const maps = 'https://maps.app.goo.gl/ZRK2S3A5cnPcEV3Y7'
export const directions = maps
export const mapEmbed = 'https://www.google.com/maps?q=' + point + '&z=17&output=embed'
export const contactName = 'Pjerin Lekgegaj'
export const displayPhone = '+355 68 208 2624'
export const consultation = (lang: Lang) => 'mailto:' + email + '?subject=' + encodeURIComponent(lang === 'sq' ? 'Kërkesë për konsultë' : 'Consultation request')
export const navPages = ['home', 'about', 'services', 'insights', 'contact'] as const
export const names = {
  en: {
    home: 'Home',
    services: 'Services',
    about: 'About Us',
    contact: 'Contacts', insights: 'Legal Insights', privacy: 'Privacy Policy', disclaimer: 'Legal Disclaimer',
  },
  sq: {
    home: 'Kreu',
    services: 'Shërbimet',
    about: 'Rreth nesh',
    contact: 'Kontakt', insights: 'Informacione ligjore', privacy: 'Privatësia', disclaimer: 'Njoftim ligjor',
  },
}
