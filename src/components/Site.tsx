import Image from 'next/image'
import {
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  Plus,
  Navigation,
  MessageCircle,
} from 'lucide-react'
import { still } from '@/lib/film'
import { Hero } from './Hero'
import { catalog, Entry } from '@/lib/content'
import {
  Lang,
  Page,
  office as o,
  names,
  path,
  base,
  menu,
  request,
  consult,
} from '@/lib/site'

function content(l: Lang, p: Page, slug?: string) {
  const sq = l === 'sq'
  const entry =
    p === 'services' || p === 'insights'
      ? catalog[p].find((x) => x.slug === slug)
      : undefined
  const title =
    entry?.[l][0] ??
    (p === 'home'
      ? sq
        ? 'Konsulencë ligjore dhe biznesi'
        : 'Legal & Business Consulting'
      : p === 'insights'
        ? sq
          ? 'Botime juridike'
          : 'Legal Insights'
        : names[l][p])
  const descriptions = {
    home: sq
      ? 'Mbrojtje penale, përfaqësim gjyqësor dhe këshillim biznesi në Durrës, Shqipëri.'
      : 'Criminal defence, court representation and business consulting in Durrës, Albania.',
    about: sq
      ? 'Njihuni me veprimtarinë dhe parimet e punës së Lekgegaj Consulting.'
      : 'Learn about the practice and working principles of Lekgegaj Consulting.',
    services: sq
      ? 'Shfletoni fushat e praktikës ligjore dhe shërbimet e konsulencës për biznesin.'
      : 'Explore legal practice areas and consulting services for businesses.',
    insights: sq
      ? 'Udhëzues praktikë për përgatitjen e dokumenteve dhe pyetjeve për konsultë.'
      : 'Practical guides to preparing documents and questions for a consultation.',
    contact: sq
      ? 'Kontaktoni zyrën në Durrës me telefon, email ose WhatsApp.'
      : 'Contact our Durrës office by phone, email or WhatsApp.',
    privacy: sq
      ? 'Si trajtohen të dhënat e kontaktit dhe shërbimet e jashtme.'
      : 'How contact details and external services are handled.',
    disclaimer: sq
      ? 'Qëllimi dhe kufijtë e informacionit të publikuar.'
      : 'Purpose and limitations of the information published here.',
  }
  return {
    title,
    entry,
    description: entry?.[l][1] ?? descriptions[p],
    frame:
      entry?.frame ??
      {
        home: 8,
        about: 6,
        services: 5,
        insights: 7,
        contact: 0,
        privacy: 2,
        disclaimer: 5,
      }[p],
  }
}
export function meta(l: Lang, p: Page, slug?: string) {
  const data = content(l, p, slug)
  const title = data.title + ' | ' + o.company
  const url = (language: Lang) => base + path(language, p, slug)
  const social = {
    title,
    description: data.description,
    images: [base + still(data.frame)],
  }
  return {
    title,
    description: data.description,
    icons: { icon: '/logo.svg' },
    alternates: {
      canonical: url(l),
      languages: { sq: url('sq'), en: url('en'), 'x-default': url('sq') },
    },
    openGraph: {
      ...social,
      locale: l === 'sq' ? 'sq_AL' : 'en_GB',
      url: url(l),
      siteName: o.company,
      type: p === 'insights' && slug ? 'article' : 'website',
    },
    twitter: { ...social, card: 'summary_large_image' as const },
  }
}
const schema = {
  '@context': 'https://schema.org',
  '@type': 'LegalService',
  name: o.company,
  url: base,
  telephone: o.phone.slice(4),
  email: o.email,
  image: base + '/office.webp',
  logo: base + '/logo.svg',
  hasMap: o.maps,
  address: {
    '@type': 'PostalAddress',
    addressLocality: o.city,
    postalCode: o.zip,
    addressCountry: o.country,
  },
}

export function Site({
  lang: l,
  page: p,
  slug,
}: {
  lang: Lang
  page: Page
  slug?: string
}) {
  const sq = l === 'sq',
    home = p === 'home',
    tr = (a: string, b: string) => (sq ? a : b)
  const { title, entry, frame, description } = content(l, p, slug)
  const url = (page: Page, s?: string) => path(l, page, s)
  const link = (page: Page, text: string, s?: string) => (
    <a className="link" href={url(page, s)}>
      {text}
      <ArrowUpRight />
    </a>
  )
  const photo = (n: number) => (
    <Image width={850} height={478} alt="" src={still(n, true)} />
  )
  const book = (
    <a className="btn blue" href={request(l)}>
      {consult[l]}
      <ArrowUpRight />
    </a>
  )
  const topic = (item: Entry) => item.topic?.[sq ? 0 : 1]
  const guideNote = tr(
    'Ky material është informues. Përpara se të mbështeteni tek ai, kërkoni këshillë për rastin tuaj dhe konfirmoni nëse zyra mund ta trajtojë.',
    'This guide is for general information. Seek advice specific to your circumstances and confirm whether the firm can assist before relying on it.',
  )
  const faq = [
    [
      tr('Si mund të kërkoj një konsultë?', 'How do I request a consultation?'),
      tr(
        'Butoni i konsultës hap WhatsApp me një mesazh të përgatitur. Dërgojeni ose telefononi zyrën. Takimi caktohet pasi të konfirmojmë orarin.',
        'The consultation button opens WhatsApp with a suggested message. Send it or call the office. An appointment is arranged once we confirm a time.',
      ),
    ],
    [
      tr(
        'Çfarë të përgatis për bisedën e parë?',
        'What should I prepare for the first conversation?',
      ),
      tr(
        'Përmblidhni çështjen në pak fjali. Shënoni datat dhe çdo afat të afërt. Prisni udhëzime përpara se të dërgoni të dhëna të ndjeshme.',
        'Summarise the issue in a few sentences. Note key dates and upcoming deadlines. Wait for guidance before sharing sensitive information.',
      ),
    ],
    [
      tr(
        'A mund t’ju kontaktoj nga jashtë Shqipërisë?',
        'Can I contact you from outside Albania?',
      ),
      tr(
        'Po. Dërgoni një email ose mesazh në WhatsApp me zonën tuaj kohore dhe përshkrimin e shkurtër të çështjes në Shqipëri.',
        'Yes. Email or message us on WhatsApp with your time zone and a brief outline of your matter in Albania.',
      ),
    ],
    [
      tr('Si përcaktohet tarifa?', 'How are fees determined?'),
      tr(
        'Kërkoni sqarim për tarifën, shpenzimet e mundshme dhe punën që përfshihet përpara se të vendosni si të vazhdoni.',
        'Ask about fees, possible expenses and the scope of work before deciding how to proceed.',
      ),
    ],
  ]
  const approach = [
    [
      tr('Biseda e parë', 'Initial conversation'),
      tr(
        'Sqarojmë objektivin tuaj dhe përcaktojmë nëse ka afate që kërkojnë vëmendje të menjëhershme.',
        'We clarify your objective and identify any deadlines that need immediate attention.',
      ),
    ],
    [
      tr('Vlerësimi', 'Assessment'),
      tr(
        'Shqyrtojmë dokumentet dhe diskutojmë mundësitë, rreziqet dhe ndikimin praktik të secilës zgjedhje.',
        'We review documents and discuss options, risks and the practical consequences of each choice.',
      ),
    ],
    [
      tr('Hapat e mëtejshëm', 'Next steps'),
      tr(
        'Përcaktojmë së bashku fushën e punës, përgjegjësitë dhe mënyrën e komunikimit.',
        'Together we agree on the scope of work, responsibilities and how to stay in touch.',
      ),
    ],
  ]
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <a className="skip" href="#main">
        {tr('Kaloni te përmbajtja', 'Skip to content')}
      </a>
      <Hero
        searchItems={(['services', 'insights'] as const).flatMap((group) =>
          catalog[group].map((item) => ({
            title: item[l][0],
            description: item[l][1],
            group: names[l][group],
            href: url(group, item.slug),
          })),
        )}
        lang={l}
        page={p}
        slug={slug}
        title={title}
        frame={frame}
      />
      <main id="main" tabIndex={-1}>
        {(home || p === 'about') && (
          <section className="wrap split firm">
            <div>
              <div className="label">{names[l].about}</div>
              <h2>{o.company}</h2>
              <p>
                {tr(
                  'Nga zyra jonë në Durrës, përfaqësojmë individë dhe familje në gjykatat shqiptare dhe ndihmojmë kompani në Shqipëri dhe jashtë saj të planifikojnë zhvillimin dhe të negociojnë kontrata.',
                  'From our Durrës office, we represent individuals and families in Albanian courts and help companies in Albania and abroad plan growth and negotiate contracts.',
                )}
              </p>
              {home ? (
                link('about', tr('Njihuni me ne', 'About the firm'))
              ) : (
                <>
                  <h3>{tr('Parimet tona', 'Our principles')}</h3>
                  <p>
                    {tr(
                      'Në çdo bisedë synojmë qartësi dhe diskrecion. Dallojmë faktet nga supozimet, shpjegojmë çfarë mbetet e pasigurt dhe përfshijmë klientin në vendimet që ndikojnë në çështjen e tij.',
                      'We value clarity and discretion in every conversation. We separate facts from assumptions, explain what remains uncertain and involve clients in decisions affecting their matters.',
                    )}
                  </p>
                </>
              )}
            </div>
            {photo(4)}
          </section>
        )}
        {(home || (p === 'services' && !slug)) && (
          <section className="tint practicesSection">
            <div className="wrap">
              <div className="label">{tr('Shërbimet', 'Services')}</div>
              <h2>{tr('Fushat e praktikës', 'Practice areas')}</h2>
              <div className="practices">
                {catalog.services
                  .slice(0, home ? 8 : undefined)
                  .map((item, i) => (
                    <a href={url('services', item.slug)} key={item.slug}>
                      <small>{String(i + 1).padStart(2, '0')}</small>
                      <span>{item[l][0]}</span>
                      <ArrowUpRight />
                    </a>
                  ))}
              </div>
              {home &&
                link('services', tr('Të gjitha shërbimet', 'All services'))}
            </div>
          </section>
        )}
        {home && (
          <section className="feature defence">
            <div className="wrap split">
              {photo(5)}
              <div>
                <div className="label">
                  {tr('Përfaqësim gjyqësor', 'Litigation')}
                </div>
                <h2>{tr('Mbrojtje penale', 'Criminal defence')}</h2>
                <p>
                  {tr(
                    'Një thirrje ose një seancë e afërt kërkon vëmendje të menjëhershme. Ofrojmë mbrojtje dhe përfaqësim në të gjitha shkallët e gjykimit në Shqipëri.',
                    'A summons or an upcoming hearing calls for prompt attention. We provide defence and representation at all levels of the Albanian courts.',
                  )}
                </p>
                {link(
                  'services',
                  tr('Mbrojtja në çështje penale', 'Explore criminal defence'),
                  'criminal-defence',
                )}
              </div>
            </div>
          </section>
        )}
        {(home || (p === 'services' && !slug)) && (
          <section className="wrap business">
            <div className="label">
              {tr('Biznes dhe investime', 'Business & investment')}
            </div>
            <h2>{tr('Biznesi në Shqipëri', 'Doing business in Albania')}</h2>
            <div className="grid3">
              {[
                [
                  4,
                  tr(
                    'Konsulencë për kompani',
                    'Business & corporate consulting',
                  ),
                  tr(
                    'Planifikim biznesi, zhvillim tregu dhe negociata me partnerë tregtarë.',
                    'Business planning, market development and negotiations with trading partners.',
                  ),
                  url('services', 'business'),
                ],
                [
                  1,
                  tr(
                    'Klientë dhe investitorë të huaj',
                    'International clients & investors',
                  ),
                  tr(
                    'Pyetje që ia vlen të sqaroni para një investimi në Shqipëri.',
                    'A guide to questions worth asking before investing in Albania.',
                  ),
                  url('insights', 'investment'),
                ],
                [
                  2,
                  tr('Pasuritë e paluajtshme', 'Real estate & property'),
                  tr(
                    'Udhëzues për organizimin e dokumenteve përpara një transaksioni.',
                    'A guide to organising documents before a property transaction.',
                  ),
                  url('insights', 'property'),
                ],
              ].map(([n, t, d, h]) => (
                <a key={t} className="card" href={String(h)}>
                  <div>{photo(Number(n))}</div>
                  <h3>
                    {t}
                    <ArrowUpRight />
                  </h3>
                  <p>{d}</p>
                </a>
              ))}
            </div>
          </section>
        )}
        {(home || p === 'about') && (
          <section className="tint method">
            <div className="wrap">
              <h2>{tr('Si punojmë', 'Our approach')}</h2>
              <div className="grid3">
                {approach.map(([t, d], i) => (
                  <div key={t}>
                    <div className="label">0{i + 1}</div>
                    <h3>{t}</h3>
                    <p>{d}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
        {(home || (p === 'insights' && !slug)) && (
          <section className="wrap insights">
            <div className="label">
              {tr('Udhëzues praktikë', 'Practical guides')}
            </div>
            <h2>{tr('Botime juridike', 'Legal Insights')}</h2>
            <div className="grid3">
              {catalog.insights.slice(0, home ? 3 : undefined).map((item) => (
                <a
                  className="card"
                  key={item.slug}
                  href={url('insights', item.slug)}
                >
                  <div>{photo(item.frame)}</div>
                  <small>{topic(item)}</small>
                  <h3>
                    {item[l][0]}
                    <ArrowUpRight />
                  </h3>
                  <p>{item[l][1]}</p>
                </a>
              ))}
            </div>
            {home ? (
              link('insights', tr('Të gjitha botimet', 'All insights'))
            ) : (
              <p className="note">{guideNote}</p>
            )}
          </section>
        )}
        {entry && (
          <section className="wrap reading">
            <article>
              <div className="label">{topic(entry) ?? names[l].services}</div>
              <p className="lead">{description}</p>
              <h2>
                {p === 'services'
                  ? tr('Kur të na kontaktoni', 'When to contact us')
                  : tr('Çfarë të përgatisni', 'What to prepare')}
              </h2>
              <p>{entry[l][2]}</p>
              <h2>
                {p === 'services'
                  ? tr('Si punojmë', 'How we work')
                  : tr('Hapi tjetër', 'Next step')}
              </h2>
              <p>{entry[l][3]}</p>
              {p === 'insights' && <p className="note">{guideNote}</p>}
              {book}
            </article>
            <aside>
              <h3>{names[l][p]}</h3>
              {catalog[p === 'services' ? 'services' : 'insights']
                .filter((i) => i !== entry)
                .map((i) => (
                  <a key={i.slug} href={url(p, i.slug)}>
                    {i[l][0]}
                    <ArrowUpRight />
                  </a>
                ))}
            </aside>
          </section>
        )}
        {(home || p === 'contact') && (
          <section className="wrap faq">
            <h2>{tr('Pyetje të shpeshta', 'Frequently asked questions')}</h2>
            <div>
              {faq.map(([q, a]) => (
                <details key={q}>
                  <summary>
                    {q}
                    <Plus />
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </section>
        )}
        {p === 'privacy' && (
          <section className="wrap prose">
            <h2>{tr('Komunikimi me zyrën', 'Contacting the office')}</h2>
            <p>
              {tr(
                'Kur na kontaktoni, përdorim të dhënat që jepni për të kuptuar kërkesën dhe për t’ju përgjigjur. Në mesazhin e parë shmangni dokumentet e identifikimit dhe të dhënat e ndjeshme. Për pyetje mbi të dhënat tuaja përdorni emailin më poshtë.',
                'When you contact us, we use the details you provide to understand and respond to your enquiry. Avoid identity documents and sensitive details in your initial message. For questions about your information, use the email below.',
              )}
            </p>
            <h3>{tr('Shërbimet e jashtme', 'External services')}</h3>
            <p>
              {tr(
                'Kur ngarkohet harta, shfletuesi lidhet me Google. Kur hapni WhatsApp, lidheni me shërbimin e tij. Këto shërbime mund të marrin adresën IP dhe të dhëna të shfletuesit sipas politikave të tyre.',
                'Loading the map connects your browser to Google. Opening a WhatsApp link connects you to WhatsApp. These providers may receive your IP address and browser information under their own privacy policies.',
              )}
            </p>
          </section>
        )}
        {p === 'disclaimer' && (
          <section className="wrap prose">
            <h2>{tr('Informacion i përgjithshëm', 'General information')}</h2>
            <p>
              {guideNote}{' '}
              {tr(
                'Leximi i faqes ose dërgimi i një mesazhi nuk krijon marrëdhënie përfaqësimi dhe nuk garanton përgjigje brenda një afati të caktuar. Rezultati i një çështjeje nuk mund të garantohet. Filmi dhe skenat ilustruese janë animacione dhe imazhe të krijuara me inteligjencë artificiale. Ato nuk janë xhirime dokumentare të Shqipërisë. Fotografia e zyrës është origjinale.',
                'Reading this site or sending a message does not establish representation or guarantee a response by a particular deadline. No outcome can be guaranteed. The film combines animation and AI-generated imagery. It illustrates the themes of the practice. The scenes do not document actual places or events in Albania. The office photograph is authentic.',
              )}
            </p>
          </section>
        )}
        <section className="feature" id="contact">
          <div className="wrap split">
            <div>
              <div className="label">{names[l].contact}</div>
              <h2>{tr('Kërkoni një konsultë', 'Request a consultation')}</h2>
              <a href={request(l)} className="btn primary">
                <MessageCircle />
                {consult[l]}
              </a>
            </div>
            <div className="contacts">
              <h3>{o.person}</h3>
              <a href={o.phone}>
                <Phone />
                {o.number}
              </a>
              <a href={'mailto:' + o.email}>
                <Mail />
                {o.email}
              </a>
              <a href={o.whatsapp}>
                <MessageCircle />
                WhatsApp
              </a>
            </div>
          </div>
        </section>
        {(home || p === 'contact') && (
          <section className="wrap split location">
            <Image
              className="office"
              src="/office.webp"
              width={800}
              height={1483}
              alt={tr(
                'Fasada e zyrës së Lekgegaj Consulting në Durrës',
                'Lekgegaj Consulting office facade in Durrës',
              )}
            />
            <div>
              <div className="label">{tr('Zyra jonë', 'Our office')}</div>
              <h2>{o.address[l]}</h2>
              <p>
                {tr(
                  'Kur shikoni përballë fasadës, hyrja e zyrës ndodhet në të majtë.',
                  'When facing the building, the office entrance is on the left.',
                )}
              </p>
              <iframe
                loading="lazy"
                title={tr('Zona e zyrës', 'Office area')}
                src={o.area + '&hl=' + l}
                width="100%"
                height="300"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="actions">
                <a className="btn blue" href={o.directions}>
                  <Navigation />
                  {tr('Udhëzime për rrugën', 'Get Directions')}
                </a>
                <a className="link" href={o.maps}>
                  <MapPin />
                  {tr('Hap në Google Maps', 'Open in Google Maps')}
                </a>
              </div>
              <p className="note">
                {tr(
                  'Harta tregon zonën. Për itinerarin, hapni lidhjen dhe zgjidhni udhëzimet në Google Maps.',
                  'The map shows the area. For a route, open the link and choose Directions in Google Maps.',
                )}
              </p>
            </div>
          </section>
        )}
      </main>
      <footer>
        <div className="wrap">
          <div className="foot">
            <a href={url('home')}>
              <Image src="/logo.svg" alt={o.company} width={165} height={79} />
            </a>
            {menu.map((k) => (
              <a key={k} href={url(k)}>
                {names[l][k]}
              </a>
            ))}
          </div>
          <div className="foot">
            <span>© 2026 {o.company}</span>
            {process.env.NEXT_PUBLIC_REVIEW && (
              <a href="/film/coast.mp4">
                <span className="desktopEdition">
                  {tr('Filmi ilustrues', 'Illustrative film')} · 00:45 ·{' '}
                  {process.env.NEXT_PUBLIC_REVIEW}
                </span>
                <span className="mobileEdition">
                  {tr('Filmi ilustrues', 'Illustrative film')} · 00:45 ·{' '}
                  {process.env.NEXT_PUBLIC_MOBILE_REVIEW ??
                    process.env.NEXT_PUBLIC_REVIEW}
                </span>
              </a>
            )}
            {(['privacy', 'disclaimer'] as const).map((k) => (
              <a key={k} href={url(k)}>
                {names[l][k]}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </>
  )
}
