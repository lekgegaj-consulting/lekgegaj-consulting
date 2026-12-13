import Image from 'next/image'
import {
  ArrowUpRight,
  Briefcase,
  Scale,
  MapPin,
  Phone,
  MessageCircle,
  Navigation,
  Mail,
  Plus,
} from 'lucide-react'
import {
  base,
  names,
  path,
  Lang,
  Page,
  phone,
  whatsapp,
  email,
  maps,
  directions,
  pages,
} from '@/lib/site'
import { Hero } from './Hero'

export function meta(lang: Lang, page: Page) {
  const title =
    (page === 'home'
      ? lang === 'sq'
        ? 'Konsulencë ligjore dhe biznesi'
        : 'Legal & Business Consulting'
      : names[lang][page]) + ' | Lekgegaj Consulting, Durrës'
  const url = base + path(lang, page)
  const description =
    lang === 'sq'
      ? 'Përfaqësim në gjykatë, leje qëndrimi, kontrata tregtare dhe këshillim biznesi nga zyra jonë në Durrës.'
      : 'Court representation, residence permits, commercial contracts and business planning from our office in Durrës, Albania.'
  return {
    title,
    description,
    icons: { icon: '/logo.svg' },
    alternates: {
      canonical: url,
      languages: { en: base + path('en', page), sq: base + path('sq', page) },
    },
    openGraph: {
      title,
      description,
      url,
      locale: lang === 'sq' ? 'sq_AL' : 'en_GB',
      images: [base + '/og.jpg'],
    },
    twitter: {
      card: 'summary_large_image' as const,
      title,
      description,
      images: [base + '/og.jpg'],
    },
  }
}
const schema = {
  '@context': 'https://schema.org',
  '@type': 'LegalService',
  name: 'Lekgegaj Consulting',
  url: base,
  telephone: phone.slice(4),
  email,
  image: base + '/office.webp',
  logo: base + '/logo.svg',
  hasMap: maps,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Durrës',
    postalCode: '2001',
    addressCountry: 'AL',
  },
  geo: { '@type': 'GeoCoordinates', latitude: 41.315067, longitude: 19.445697 },
}

export function Site({ lang, page }: { lang: Lang; page: Page }) {
  const tr = (en: string, sq: string) => (lang === 'sq' ? sq : en)
  const home = page === 'home'
  const legal = tr('Legal services', 'Shërbime ligjore'),
    business = tr('Business consulting', 'Konsulencë biznesi')
  const lines = [
    [
      [
        tr('Criminal law', 'E drejta penale'),
        tr(
          'Defence and representation in criminal proceedings at every level of the Albanian courts.',
          'Mbrojtje dhe përfaqësim në çështje penale në të gjitha shkallët e gjykimit në Shqipëri.',
        ),
      ],
      [
        tr('Civil law', 'E drejta civile'),
        tr(
          'Advice and representation in civil disputes, including disagreements over contracts.',
          'Këshillim dhe përfaqësim në mosmarrëveshje civile, përfshirë ato që lidhen me kontratat.',
        ),
      ],
      [
        tr('Administrative law', 'E drejta administrative'),
        tr(
          'Assistance in dealings and disputes with public authorities.',
          'Asistencë në marrëdhëniet dhe mosmarrëveshjet me institucionet publike.',
        ),
      ],
      [
        tr('Family law', 'E drejta familjare'),
        tr(
          'Guidance on divorce, child custody and inheritance.',
          'Këshillim për zgjidhjen e martesës, kujdestarinë e fëmijëve dhe trashëgiminë.',
        ),
      ],
      [
        tr('Immigration and residence', 'Emigracioni dhe qëndrimi'),
        tr(
          'Support with visas, residence permits and procedures to lift expulsion orders.',
          'Asistencë për viza, leje qëndrimi dhe procedura për heqjen e urdhrave të dëbimit.',
        ),
      ],
    ],
    [
      [
        tr('Business development', 'Zhvillimi i biznesit'),
        tr(
          'Market analysis to identify where and how your company can expand.',
          'Analizë e tregut për të identifikuar mundësitë e zgjerimit të kompanisë suaj.',
        ),
      ],
      [
        tr('Sales and marketing', 'Shitjet dhe marketingu'),
        tr(
          'Planning sales channels and marketing strategies around your customers.',
          'Planifikim i kanaleve të shitjes dhe strategjive të marketingut sipas nevojave të klientëve tuaj.',
        ),
      ],
      [
        tr('Commercial contracts', 'Kontrata tregtare'),
        tr(
          'Drafting and negotiation of agreements with commercial partners.',
          'Hartim dhe negocim i marrëveshjeve me partnerët tregtarë.',
        ),
      ],
      [
        tr('Business planning', 'Plane biznesi'),
        tr(
          'Business plans and financial projections for new and established companies.',
          'Plane biznesi dhe parashikime financiare për kompani të reja dhe ekzistuese.',
        ),
      ],
      [
        tr('Management', 'Menaxhim'),
        tr(
          'Review of day-to-day operations and advice on improving business processes.',
          'Shqyrtim i veprimtarisë së përditshme dhe këshillim për përmirësimin e proceseve të biznesit.',
        ),
      ],
    ],
  ]
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <a className="skip" href="#main">
        {tr('Skip to content', 'Kaloni te përmbajtja')}
      </a>
      <Hero lang={lang} page={page} />
      <main id="main">
        {(home || page === 'about') && (
          <section id="about" className="wrap split">
            <Image src="/advice.webp" width={780} height={550} alt="" />
            <div>
              <div className="label">{names[lang].about}</div>
              <h2>Lekgegaj Consulting</h2>
              <p>
                {tr(
                  'From our office in Durrës, we advise individuals, families and companies in Albania and abroad. Our work ranges from family and civil proceedings to commercial negotiations and business planning.',
                  'Nga zyra jonë në Durrës këshillojmë individë, familje dhe kompani në Shqipëri dhe jashtë saj. Puna jonë përfshin çështje familjare dhe civile, negociata tregtare dhe planifikim biznesi.',
                )}
              </p>
              {home ? (
                <a className="textlink" href={path(lang, 'about')}>
                  {tr('Meet the firm', 'Njihuni me ne')}
                  <ArrowUpRight />
                </a>
              ) : (
                <>
                  <h3>Av. Tone Lekgegaj</h3>
                  {legal}
                  <h3>Pjerin Lekgegaj</h3>
                  {business}
                </>
              )}
            </div>
          </section>
        )}
        {(home || page === 'services') && (
          <section id="services" className="dark">
            <div className="wrap">
              <div className="label">Lekgegaj Consulting</div>
              <h2>{tr('Our services', 'Shërbimet tona')}</h2>
              <div className="split">
                {[Scale, Briefcase].map((Icon, i) => (
                  <article key={i} id={i ? 'business' : 'legal'}>
                    <Icon size={36} strokeWidth={1.25} />
                    <h3>{i ? business : legal}</h3>
                    {lines[i].map(([title, desc]) => (
                      <details key={title} open={!home}>
                        <summary>
                          {title}
                          <Plus size={18} />
                        </summary>
                        <p>{desc}</p>
                      </details>
                    ))}
                    <a
                      className="textlink"
                      href={
                        home
                          ? path(lang, 'services') +
                            (i ? '#business' : '#legal')
                          : '#office'
                      }
                    >
                      {home
                        ? tr('View services', 'Shihni shërbimet')
                        : tr('Discuss your needs', 'Flisni me ne')}
                      <ArrowUpRight />
                    </a>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}
        {(home || page === 'about') && (
          <section className="wrap">
            <div className="label">{tr('Our approach', 'Qasja jonë')}</div>
            <h2>{tr('Why Lekgegaj Consulting', 'Pse Lekgegaj Consulting')}</h2>
            <div className="benefits">
              {[
                [
                  tr('Court representation', 'Përfaqësim gjyqësor'),
                  tr(
                    'We represent clients at every level of the Albanian court system.',
                    'Përfaqësojmë klientët në të gjitha shkallët e gjykimit në Shqipëri.',
                  ),
                ],
                [
                  tr('Two perspectives', 'Dy këndvështrime'),
                  tr(
                    'When a contract affects your business plans, we consider both the legal terms and the commercial impact.',
                    'Kur një kontratë ndikon në planet tuaja, shqyrtojmë si kushtet ligjore, ashtu edhe ndikimin tregtar.',
                  ),
                ],
                [
                  tr('Personal guidance', 'Këshillim individual'),
                  tr(
                    'We start by listening to your priorities, then explain your options and agree on the next steps with you.',
                    'Fillimisht dëgjojmë prioritetet tuaja, më pas shpjegojmë mundësitë dhe vendosim së bashku për hapat e mëtejshëm.',
                  ),
                ],
              ].map(([title, desc], i) => (
                <article key={title}>
                  <em>0{i + 1}</em>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </article>
              ))}
            </div>
          </section>
        )}
        <section id="office" className="dark">
          <div className="wrap split">
            <Image
              className="office"
              src="/office.webp"
              width={800}
              height={1483}
              alt={tr(
                'Entrance to the Lekgegaj Consulting office in Durrës',
                'Hyrja e zyrës së Lekgegaj Consulting në Durrës',
              )}
            />
            <div>
              <div className="label">{names[lang].contact}</div>
              <h2>{tr('Our office', 'Zyra jonë')}</h2>
              <a href={maps}>
                <MapPin />
                Durrës 2001, Albania
              </a>
              <a href={phone}>
                <Phone />
                Pjerin · +355 68 208 2624
              </a>
              <a href={'mailto:' + email}>
                <Mail />
                {email}
              </a>
              <div className="flex flex-wrap gap-3 my-6">
                <a className="gold" href={whatsapp}>
                  <MessageCircle />
                  WhatsApp
                </a>
                <a className="bordered" href={directions}>
                  <Navigation />
                  {tr('Get directions', 'Shihni itinerarin')}
                </a>
              </div>
              <iframe
                loading="lazy"
                title={tr('Office location', 'Vendndodhja e zyrës')}
                src={maps + '&z=17&output=embed&hl=' + lang}
                width="100%"
                height="255"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap flex flex-wrap items-center justify-between gap-6">
          <span>© 2026 Lekgegaj Consulting</span>
          <div className="flex flex-wrap gap-5">
            {pages.map((p) => (
              <a key={p} href={path(lang, p)}>
                {names[lang][p]}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </>
  )
}
