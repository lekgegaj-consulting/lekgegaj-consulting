// Each entry contains a title, overview, typical situation and practical next step.
type Text = [string, string, string, string]
export type Entry = {
  slug: string
  frame: number
  sq: Text
  en: Text
  topic?: [string, string]
}
const services: Entry[] = [
  {
    slug: 'criminal-defence',
    frame: 5,
    sq: [
      'E drejta penale dhe mbrojtja',
      'Mbrojtje në çështje penale në të gjitha shkallët e gjykimit në Shqipëri.',
      'Nëse keni marrë një thirrje ose është caktuar një seancë, tregoni datën dhe institucionin që ju ka njoftuar. Për çështje urgjente, telefononi drejtpërdrejt.',
      'Shqyrtojmë njoftimin, rindërtojmë rrjedhën e ngjarjeve me ju dhe diskutojmë dokumentet dhe hapat e mbrojtjes për fazën përkatëse.',
    ],
    en: [
      'Criminal Law & Defence',
      'Defence in criminal proceedings at every level of the Albanian courts.',
      'If you have received a summons or have a hearing scheduled, identify the date and issuing authority. For urgent matters, call directly.',
      'We review the notice, reconstruct the sequence of events with you and discuss the documents and defence options relevant to this stage.',
    ],
  },
  {
    slug: 'litigation',
    frame: 5,
    sq: [
      'Përfaqësim gjyqësor dhe zgjidhje mosmarrëveshjesh',
      'Përfaqësim para gjykatave shqiptare në çështje civile, penale, familjare dhe administrative.',
      'Mund të keni marrë një padi, një vendim ose një njoftim për seancë. Edhe nëse çështja ka nisur më herët, sqaroni në cilën fazë ndodhet.',
      'Rendisim aktet sipas datës, përcaktojmë pikat ku palët nuk pajtohen dhe diskutojmë përfaqësimin për hapin e radhës.',
    ],
    en: [
      'Litigation & Legal Representation',
      'Representation before Albanian courts in civil, criminal, family and administrative proceedings.',
      'You may have received a claim, a decision or a hearing notice. If proceedings are already underway, explain which stage the case has reached.',
      'We organise the case papers by date, identify the points in dispute and discuss representation for the next step.',
    ],
  },
  {
    slug: 'civil',
    frame: 7,
    sq: [
      'E drejta civile',
      'Këshillim dhe përfaqësim në mosmarrëveshje civile, përfshirë ato që lidhen me marrëveshje mes palëve.',
      'Një pagesë mund të jetë vonuar ose palët mund të kenë kuptime të ndryshme për një detyrim.',
      'Krahasojmë marrëveshjen me korrespondencën dhe provat e pagesës. Diskutojmë rezultatin që kërkoni dhe mundësitë për zgjidhje.',
    ],
    en: [
      'Civil Law',
      'Advice and representation in civil disputes, including disagreements about private agreements.',
      'A payment may be overdue or two parties may understand an obligation differently.',
      'We compare the agreement with correspondence and proof of payment, then discuss your objectives and possible ways to resolve the dispute.',
    ],
  },
  {
    slug: 'business',
    frame: 4,
    sq: [
      'Konsulencë biznesi',
      'Planifikim, zhvillim biznesi, menaxhim, shitje dhe strategji marketingu për kompani të reja dhe ekzistuese.',
      'Kur planifikoni zgjerimin, duhet të krahasoni tregjet, kostot dhe burimet e nevojshme.',
      'Përcaktojmë objektivat, analizojmë klientët dhe kanalet e shitjes dhe ndërtojmë një plan me parashikime financiare dhe hapa zbatimi.',
    ],
    en: [
      'Business Consulting',
      'Planning, business development, management, sales and marketing strategy for new and established companies.',
      'When considering expansion, you may need to compare markets, costs and staffing needs.',
      'We define objectives, examine customers and sales channels, and develop a plan with financial projections and implementation steps.',
    ],
  },
  {
    slug: 'contracts',
    frame: 7,
    sq: [
      'Kontrata tregtare',
      'Hartim, shqyrtim dhe negocim i kontratave me partnerë tregtarë.',
      'Një projektkontratë mund të lërë të paqarta afatet e dorëzimit, pagesat ose përgjegjësitë e palëve.',
      'Krahasojmë tekstin me kushtet e negociuara, evidentojmë mospërputhjet dhe propozojmë formulime konkrete për diskutim.',
    ],
    en: [
      'Commercial Contracts',
      'Drafting, review and negotiation of contracts with commercial partners.',
      'A draft may leave delivery schedules, payment terms or responsibilities unclear.',
      'We compare the text with negotiated terms, flag inconsistencies and propose specific wording for discussion.',
    ],
  },
  {
    slug: 'immigration',
    frame: 1,
    sq: [
      'Emigracioni dhe lejet e qëndrimit',
      'Asistencë për leje qëndrimi dhe procedura për heqjen e urdhrave të dëbimit.',
      'Nëse jeni shtetas i huaj dhe keni marrë një njoftim, mbani shënim datën e marrjes dhe çdo takim të planifikuar.',
      'Shqyrtojmë historikun e qëndrimit dhe komunikimet me autoritetet. Diskutojmë dokumentet që mungojnë dhe hapat e mundshëm.',
    ],
    en: [
      'Immigration & Residency',
      'Assistance with residence permits and procedures to lift expulsion orders.',
      'If you are a foreign national who has received a notice, record when it arrived and any scheduled appointments.',
      'We review your residence history and correspondence with the authorities, then discuss missing documents and possible next steps.',
    ],
  },
  {
    slug: 'family',
    frame: 6,
    sq: [
      'E drejta familjare',
      'Këshillim për zgjidhjen e martesës, kujdestarinë e fëmijëve dhe çështje të trashëgimisë.',
      'Mund të kërkoni ndihmë për një marrëveshje familjare ose për një çështje që tashmë po shqyrtohet në gjykatë.',
      'Në një bisedë private sqarojmë prioritetet tuaja, marrëveshjet ekzistuese dhe çështjet që mbeten për t’u zgjidhur.',
    ],
    en: [
      'Family Law',
      'Guidance on divorce, child custody and inheritance matters.',
      'You may need help with a family arrangement or proceedings already before the court.',
      'In a private conversation we clarify your priorities, review existing agreements and identify the issues that remain unresolved.',
    ],
  },
  {
    slug: 'administrative',
    frame: 5,
    sq: [
      'E drejta administrative',
      'Këshillim dhe përfaqësim në marrëdhëniet me institucionet publike.',
      'Mund të keni marrë një vendim administrativ që nuk e kuptoni ose me të cilin nuk jeni dakord.',
      'Shqyrtojmë kërkesën fillestare, përgjigjen e institucionit dhe datat e njoftimeve për të diskutuar mundësitë e kundërshtimit.',
    ],
    en: [
      'Administrative Law',
      'Advice and representation in dealings with public authorities.',
      'You may have received an administrative decision that you do not understand or disagree with.',
      'We review the original application, the authority’s response and notification dates to discuss possible ways to challenge the decision.',
    ],
  },
  {
    slug: 'development',
    frame: 2,
    sq: [
      'Zhvillimi i biznesit',
      'Vlerësim i mundësive për zgjerim në tregje të reja dhe zhvillim të ofertës ekzistuese.',
      'Kur po zgjidhni mes një produkti të ri dhe zgjerimit të rrjetit të shitjeve, përgatitni të dhënat për klientët dhe kostot aktuale.',
      'Krahasojmë kërkesën, burimet dhe pengesat për secilën alternativë. Përcaktojmë si mund të testohet ideja para një angazhimi më të madh.',
    ],
    en: [
      'Business Development',
      'Assess opportunities to enter a market or expand an existing offer.',
      'If you are choosing between a new product and expanding distribution, bring information on your customers and current costs.',
      'We compare demand, resources and constraints for each option and identify ways to test the idea before a larger commitment.',
    ],
  },
  {
    slug: 'marketing',
    frame: 3,
    sq: [
      'Strategjia e shitjeve dhe marketingut',
      'Planifikim i kanaleve të shitjes dhe i komunikimit me klientët.',
      'Nëse kërkesat për informacion nuk kthehen në porosi, mblidhni shembuj të ofertave, çmimeve dhe përgjigjeve të klientëve.',
      'Shqyrtojmë hapat nga kontakti i parë deri te porosia dhe propozojmë ndryshime që mund të maten në secilin kanal.',
    ],
    en: [
      'Sales & Marketing Strategy',
      'Plan sales channels and customer communications.',
      'If enquiries rarely turn into orders, collect examples of offers, prices and customer feedback.',
      'We examine the steps from first contact to purchase and propose measurable changes for each channel.',
    ],
  },
  {
    slug: 'planning',
    frame: 4,
    sq: [
      'Planifikimi dhe menaxhimi i biznesit',
      'Plane biznesi, parashikime financiare dhe shqyrtim i proceseve të punës.',
      'Kur nisni një veprimtari të re ose riorganizoni një ekip, identifikoni shpenzimet fikse dhe përgjegjësitë që mbeten të paqarta.',
      'Punojmë me skenarë të ndryshëm të të ardhurave dhe kostove. I lidhim objektivat me përgjegjësit dhe afatet e zbatimit.',
    ],
    en: [
      'Business Planning & Management',
      'Business plans, financial projections and reviews of operating processes.',
      'When launching a venture or reorganising a team, identify fixed expenses and responsibilities that remain unclear.',
      'We work through revenue and cost scenarios and match objectives to responsibilities and implementation dates.',
    ],
  },
]
const insights: Entry[] = [
  {
    slug: 'legislation',
    frame: 6,
    topic: ['Legjislacioni shqiptar', 'Albanian Legislation'],
    sq: [
      'Si të identifikoni një akt ligjor',
      'Përgatitni një referencë që të mund të kontrollohet gjatë konsultës.',
      'Shënoni titullin e plotë, numrin, datën dhe nenin që ju intereson. Ruani lidhjen e burimit dhe kopjen që keni lexuar.',
      'Përcaktoni datën e ngjarjes suaj dhe kërkoni verifikimin e versionit që lidhet me atë datë.',
    ],
    en: [
      'How to identify a legal text',
      'Prepare a reference that can be checked during your consultation.',
      'Record the full title, number, date and relevant article. Save the source link and the copy you read.',
      'Identify the date of your event and ask which version of the text applies to that date.',
    ],
  },
  {
    slug: 'summons',
    frame: 5,
    topic: ['E drejta penale', 'Criminal Law'],
    sq: [
      'Para bisedës së parë për një thirrje',
      'Organizoni informacionin bazë pa shpërndarë hollësi të ndjeshme.',
      'Mbani pranë njoftimin dhe zarfin. Shënoni kur e morët, kush e ka lëshuar dhe kur pritet të paraqiteni.',
      'Telefononi për të sqaruar urgjencën. Pyesni si të ndani dokumentet në mënyrë të sigurt përpara se t’i dërgoni.',
    ],
    en: [
      'Before your first call about a summons',
      'Organise basic information without sharing sensitive details.',
      'Keep the notice and envelope together. Note when it arrived, who issued it and when you are expected to attend.',
      'Call to explain the urgency. Ask how to share documents securely before sending them.',
    ],
  },
  {
    slug: 'corporate',
    frame: 4,
    topic: ['E drejta tregtare', 'Business Law'],
    sq: [
      'Nga krijimi i shoqërisë te kontrata e parë',
      'Ndani pyetjet për strukturën e shoqërisë nga ato për marrëdhëniet me klientët.',
      'Listoni rolet e themeluesve, vendimet që kërkojnë miratim dhe detyrimet ndaj partnerit të parë tregtar.',
      'Krahasoni propozimin tregtar me projektkontratën. Shënoni dallimet për çmimin, dorëzimin dhe pagesën.',
    ],
    en: [
      'From company formation to the first contract',
      'Separate questions about corporate structure from those about customer relationships.',
      'List founder roles, decisions requiring approval and commitments to your first trading partner.',
      'Compare the commercial proposal with the draft contract. Mark differences in price, delivery and payment.',
    ],
  },
  {
    slug: 'chronology',
    frame: 5,
    topic: ['Praktika gjyqësore', 'Court Practice'],
    sq: [
      'Një kronologji për mosmarrëveshjet tregtare',
      'Një tabelë e shkurtër i ndihmon palët të dallojnë faktet nga interpretimet.',
      'Përdorni tri kolona për datën, ngjarjen dhe dokumentin përkatës. Përfshini porositë, faturat dhe komunikimet.',
      'Shënoni veçmas datat e pasigurta dhe pikat ku versionet e palëve ndryshojnë.',
    ],
    en: [
      'A chronology for commercial disputes',
      'A short table helps distinguish facts from interpretations.',
      'Use three columns for date, event and supporting document. Include orders, invoices and correspondence.',
      'Mark uncertain dates separately and flag where accounts differ.',
    ],
  },
  {
    slug: 'investment',
    frame: 0,
    topic: ['Investimet e huaja', 'Foreign Investments'],
    sq: [
      'Pyetje për një investim në Shqipëri',
      'Ndani objektivat tregtare nga pyetjet juridike dhe financiare.',
      'Përshkruani projektin, partnerët, burimet e financimit dhe kushtet e bankës. Shënoni çfarë është miratuar dhe çfarë po negociohet.',
      'Kërkoni sqarim për fushën e këshillimit dhe për nevojën e një specialisti bankar ose financiar.',
    ],
    en: [
      'Questions for an investment in Albania',
      'Separate business objectives from legal and financial questions.',
      'Outline the project, partners, funding sources and bank terms. Identify what has been agreed and what is still under negotiation.',
      'Clarify the scope of advice and whether a banking or financial specialist is needed.',
    ],
  },
  {
    slug: 'property',
    frame: 2,
    topic: ['Pasuritë e paluajtshme', 'Real Estate'],
    sq: [
      'Si të përgatitni një dosje prone',
      'Mbani së bashku informacionin për pronën dhe kushtet e propozuara të marrëveshjes.',
      'Shënoni adresën, identifikuesit që shfaqen në dokumente, emrat e palëve dhe dallimet ndërmjet përshkrimeve të pronës.',
      'Ruani versionet e projektmarrëveshjes sipas datës. Përgatitni pyetje për pronësinë, pagesat dhe dorëzimin.',
    ],
    en: [
      'Preparing a property file',
      'Keep information about the property alongside proposed transaction terms.',
      'Record the address, identifiers shown on documents, parties and differences between descriptions of the property.',
      'Save dated drafts of the agreement. Prepare questions about ownership, payments and handover.',
    ],
  },
  {
    slug: 'residence',
    frame: 1,
    topic: ['Emigracioni', 'Immigration'],
    sq: [
      'Dokumentet për një bisedë mbi qëndrimin',
      'Përgatitni një përmbledhje të historikut tuaj.',
      'Listoni hyrjet, daljet, aplikimet dhe përgjigjet sipas datës. Shënoni numrat e referencës së komunikimeve.',
      'Identifikoni pyetjen më urgjente. Mos dërgoni kopje të pasaportës në mesazhin e parë.',
    ],
    en: [
      'Preparing for a residence consultation',
      'Prepare an overview of your history.',
      'List arrivals, departures, applications and responses by date. Record correspondence reference numbers.',
      'Identify the most urgent question. Avoid sending passport copies in an initial message.',
    ],
  },
  {
    slug: 'updates',
    frame: 3,
    topic: ['Zhvillime ligjore', 'Legal Updates'],
    sq: [
      'Si të lexoni një njoftim për ndryshime në punësim',
      'Identifikoni burimin e një njoftimi përpara se të nxirrni përfundime.',
      'Ndani datën e publikimit nga data që përmendet për zbatimin. Kontrolloni nëse teksti përshkruan propozim apo vendim.',
      'Ruani njoftimin origjinal dhe përgatitni pyetjet për ndikimin e mundshëm në kontratën tuaj të punës.',
    ],
    en: [
      'Reading an employment update',
      'Identify the source of an announcement before drawing conclusions.',
      'Separate the publication date from any proposed effective date. Check whether the text describes a proposal or a decision.',
      'Keep the original notice and prepare questions about possible implications for your employment contract.',
    ],
  },
]
export const catalog = { services, insights }
