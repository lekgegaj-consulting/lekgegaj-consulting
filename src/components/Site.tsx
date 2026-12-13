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
  mapEmbed,
  directions,
  contactName,
  displayPhone,
  consultation,
  pages,
} from '@/lib/site'
import { Hero } from './Hero'
import { practices, practicePath } from '@/lib/practices'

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
                <p>{tr('We combine legal analysis with practical commercial advice. Each engagement starts with a review of your circumstances and an agreement on the scope of assistance.', 'Ndërthurim analizën juridike me këshillimin praktik tregtar. Çdo angazhim nis me shqyrtimin e rrethanave tuaja dhe përcaktimin e fushës së asistencës.')}</p>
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
        {(home || page === 'services') && (
          <section className="wrap practice-area">
            <div className="label">{tr('Practice areas', 'Fushat e praktikës')}</div>
            <h2>{tr('Legal clarity. Practical direction.', 'Qartësi ligjore. Orientim praktik.')}</h2>
            <div className="practice-grid">{practices.map(([slug,en,sq,de,ds]) => (
              <a key={slug} className="practice-card" href={practicePath(lang,slug)}>
                <span className="label">{slug === 'business-consulting' ? business : legal}</span>
                <h3>{tr(en,sq)}</h3><p>{tr(de,ds)}</p><ArrowUpRight />
              </a>
            ))}</div>
          </section>
        )}
        {home && (
          <>
            <section className="feature-band dark"><div className="wrap split"><Image src="/advice.webp" alt="" width={780} height={550}/><div><div className="label">{tr('Defence & disputes','Mbrojtje dhe mosmarrëveshje')}</div><h2>{tr('Protecting your rights','Mbrojtja e të drejtave tuaja')}</h2><p>{tr('Discuss criminal proceedings, civil claims and court representation with our office. We review your situation and identify the next steps.', 'Diskutoni me zyrën tonë procedimet penale, pretendimet civile dhe përfaqësimin gjyqësor. Shqyrtojmë situatën tuaj dhe identifikojmë hapat e mëtejshëm.')}</p><a className="textlink" href={practicePath(lang,'criminal-law')}>{tr('Explore criminal defence','Zbuloni mbrojtjen penale')} <ArrowUpRight/></a></div></div></section>
            <section className="wrap split"><div><div className="label">{tr('Business & international clients','Biznesi dhe klientët ndërkombëtarë')}</div><h2>{tr('Build with confidence in Albania','Zhvillohuni me siguri në Shqipëri')}</h2><p>{tr('From commercial contracts and business planning to residence-related questions, discuss your priorities with our Durrës office.', 'Nga kontratat tregtare dhe planet e biznesit deri te çështjet e qëndrimit, diskutoni prioritetet tuaja me zyrën tonë në Durrës.')}</p><a className="textlink" href={practicePath(lang,'business-consulting')}>{tr('Business consulting','Konsulencë biznesi')} <ArrowUpRight/></a></div><Image src="/city.webp" alt="" width={780} height={550}/></section>
            <section className="feature-band light-band"><div className="wrap split"><Image src="/coast.webp" alt="" width={780} height={550}/><div><div className="label">{tr('Property & investment enquiries','Pyetje për pronën dhe investimet')}</div><h2>{tr('Planning your next step?','Po planifikoni hapin e radhës?')}</h2><p>{tr('For property or investment enquiries in Albania, contact us to discuss your situation and confirm whether we can assist.', 'Për pyetje lidhur me pronën ose investimet në Shqipëri, na kontaktoni për të diskutuar situatën tuaj dhe për të konfirmuar nëse mund t’ju ndihmojmë.')}</p><a className="textlink" href={consultation(lang)}>{tr('Request a consultation','Kërkoni konsultë')} <ArrowUpRight/></a></div></div></section>
          </>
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
        {(home || page === 'insights') && <section className="wrap" id="insights"><div className="label">{tr('Legal Insights','Informacione ligjore')}</div><h2>{tr('Understand the questions that matter','Kuptoni çështjet që kanë rëndësi')}</h2><p>{tr('Our editorial topics are listed below. Verified legal publications will appear here when available.', 'Temat tona editoriale renditen më poshtë. Publikimet ligjore të verifikuara do të shfaqen këtu kur të jenë të disponueshme.')}</p><div className="topic-grid">{[['Albanian legislation','Legjislacioni shqiptar'],['Criminal law','E drejta penale'],['Business law','E drejta tregtare'],['Court practice','Praktika gjyqësore'],['Foreign investment','Investimet e huaja'],['Real estate','Pasuritë e paluajtshme'],['Immigration','Migracioni'],['Legal updates','Përditësime ligjore']].map(([en,sq])=><span key={en}>{tr(en,sq)}</span>)}</div>{home && <a className="textlink" href={path(lang,'insights')}>{tr('Explore topics','Zbuloni temat')} <ArrowUpRight/></a>}</section>}
        {home && <section className="light-band"><div className="wrap"><div className="label">FAQ</div><h2>{tr('Your first consultation','Konsulta juaj e parë')}</h2>{[
          [tr('How do I request a consultation?','Si të kërkoj një konsultë?'),tr('Contact us by telephone, email or WhatsApp to discuss availability and your needs.','Na kontaktoni me telefon, email ose WhatsApp për të diskutuar disponueshmërinë dhe nevojat tuaja.')],
          [tr('What should I prepare?','Çfarë duhet të përgatis?'),tr('A short description of the matter, relevant dates and any documents you wish to discuss. Avoid sharing sensitive files before agreeing a secure channel.','Një përshkrim të shkurtër të çështjes, datat përkatëse dhe dokumentet që dëshironi të diskutoni. Mos dërgoni dokumente të ndjeshme pa rënë dakord për një kanal të sigurt.')],
          [tr('Can I contact you from abroad?','A mund t’ju kontaktoj nga jashtë vendit?'),tr('Yes, you can make an initial enquiry by email or WhatsApp. We can discuss the scope and practical arrangements.','Po, mund të dërgoni një kërkesë fillestare me email ose WhatsApp. Mund të diskutojmë fushën e asistencës dhe organizimin praktik.')]
        ].map(([q,a])=><details key={q}><summary>{q}<Plus size={18}/></summary><p>{a}</p></details>)}</div></section>}
        {page === 'privacy' && <section className="wrap prose-copy"><h2>{tr('Contact and external services','Kontakti dhe shërbimet e jashtme')}</h2><p>{tr('This site provides direct links to email, telephone, WhatsApp and Google Maps. External services have their own privacy terms. Please do not send confidential case documents until a suitable communication channel is agreed. For privacy enquiries contact the office using the details below.', 'Faqja ofron lidhje të drejtpërdrejta me emailin, telefonin, WhatsApp dhe Google Maps. Shërbimet e jashtme kanë kushtet e tyre të privatësisë. Mos dërgoni dokumente konfidenciale pa përcaktuar një kanal të përshtatshëm komunikimi. Për pyetje mbi privatësinë kontaktoni zyrën me të dhënat më poshtë.')}</p></section>}
        {page === 'disclaimer' && <section className="wrap prose-copy"><h2>{tr('General information','Informacion i përgjithshëm')}</h2><p>{tr('Website information is general and does not constitute advice on a specific matter. Contacting the office does not by itself establish an engagement. The scope of any assistance must be agreed separately; no outcome is guaranteed.', 'Informacioni në faqe është i përgjithshëm dhe nuk përbën këshillë për një çështje konkrete. Kontaktimi i zyrës nuk krijon në vetvete një marrëdhënie angazhimi. Fusha e asistencës përcaktohet veçmas; asnjë rezultat nuk garantohet.')}</p></section>}
        <section className="consult-band"><div className="wrap"><div><div className="label">{tr('Start a conversation','Filloni një bisedë')}</div><h2>{tr('Your next step begins here.','Hapi juaj i radhës nis këtu.')}</h2></div><a className="gold" href={consultation(lang)}>{tr('Book a consultation','Kërkoni konsultë')} <ArrowUpRight/></a></div></section>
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
                {contactName} · {displayPhone}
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
              <p>{tr("The office entrance is on the left when facing the building. The embedded map is approximate; use the supplied location link for the office.", "Hyrja e zyrës ndodhet në të majtë kur shikoni fasadën. Harta e integruar është e përafërt; përdorni lidhjen e vendndodhjes së zyrës.")}</p>
              <a className="textlink" href={maps}>{tr("Open in Google Maps", "Hapni në Google Maps")} <ArrowUpRight /></a>
              <iframe
                loading="lazy"
                title={tr('Office location', 'Vendndodhja e zyrës')}
                src={mapEmbed + '&hl=' + lang}
                width="100%"
                height="255"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>
      <a className="floating-chat" href={whatsapp} aria-label="WhatsApp"><MessageCircle size={25}/><span>WhatsApp</span></a>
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
