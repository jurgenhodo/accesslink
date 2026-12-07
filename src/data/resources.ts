export type Locale = 'en' | 'sq' | 'es';

export const categories = [
  'Employment',
  'Healthcare',
  'Legal',
  'Language learning',
  'ID & basic needs',
  'Housing',
  'Education',
  'City services',
] as const;

export type Category = (typeof categories)[number];
export type Borough = 'citywide' | 'citywide-online';

export type Resource = {
  id: number;
  name: Record<Locale, string>;
  category: Category;
  borough: Borough;
  description: Record<Locale, string>;
  source: string;
  url: string;
  localizedUrls?: Partial<Record<Locale, string>>;
};

export const resources: Resource[] = [
  {
    id: 1,
    name: { en: 'Workforce1 Career Centers', sq: 'Qendrat e karrierës Workforce1', es: 'Centros de Desarrollo Profesional Workforce1' },
    category: 'Employment',
    borough: 'citywide',
    description: {
      en: 'Free help with job searches, interviews, and training for NYC residents age 18 or older who are authorized to work in the U.S.',
      sq: 'Ndihmë falas për kërkimin e punës, intervistat dhe trajnimin për banorët e Nju Jorkut që janë 18 vjeç e lart dhe kanë leje pune në SHBA.',
      es: 'Ayuda gratuita para buscar trabajo, preparar entrevistas y capacitarse. Para residentes de NYC de 18 años o más con autorización para trabajar en EE. UU.',
    },
    source: 'ACCESS NYC',
    url: 'https://access.nyc.gov/programs/workforce-1/',
    localizedUrls: { es: 'https://access.nyc.gov/es/programs/workforce-1/' },
  },
  {
    id: 2,
    name: { en: 'NYPL Career Services', sq: 'Shërbimet e karrierës të NYPL', es: 'Servicios de orientación profesional de NYPL' },
    category: 'Employment',
    borough: 'citywide-online',
    description: {
      en: 'Get free career coaching and help with résumés, cover letters, and job applications online or in person.',
      sq: 'Merrni këshillim falas për karrierën dhe ndihmë me CV-në, letrat e motivimit dhe aplikimet për punë, në internet ose personalisht.',
      es: 'Reciba orientación profesional gratuita y ayuda con el currículum, las cartas de presentación y las solicitudes de empleo, en línea o en persona.',
    },
    source: 'Jobs NYC',
    url: 'https://www.nyc.gov/employment/programs/nypl-career-services',
  },
  {
    id: 3,
    name: { en: 'NYC Care', sq: 'NYC Care', es: 'NYC Care' },
    category: 'Healthcare',
    borough: 'citywide',
    description: {
      en: 'Low- or no-cost health care through NYC Health + Hospitals for eligible New Yorkers who cannot get or afford health insurance. Call 646-692-2273 about enrollment.',
      sq: 'Kujdes shëndetësor falas ose me kosto të ulët nga NYC Health + Hospitals për banorët e Nju Jorkut që plotësojnë kushtet dhe nuk mund të marrin ose të përballojnë sigurim shëndetësor. Për regjistrim, telefononi 646-692-2273.',
      es: 'Atención médica de bajo costo o sin costo en NYC Health + Hospitals para neoyorquinos elegibles que no pueden obtener o pagar un seguro médico. Llame al 646-692-2273 para informarse sobre la inscripción.',
    },
    source: 'NYC Health + Hospitals',
    url: 'https://www.nyccare.nyc/enroll/',
    localizedUrls: { es: 'https://access.nyc.gov/es/programs/nyc-care/' },
  },
  {
    id: 4,
    name: { en: 'Immigration Legal Support Hotline', sq: 'Linja telefonike për ndihmë ligjore në çështjet e emigracionit', es: 'Línea de Apoyo Legal de Inmigración' },
    category: 'Legal',
    borough: 'citywide',
    description: {
      en: 'Call 800-354-0365 for free, confidential information and referrals to immigration legal services. Check the city’s hotline page for current hours.',
      sq: 'Telefononi 800-354-0365 për informacion falas dhe konfidencial dhe për t’u drejtuar te shërbimet ligjore për çështjet e emigracionit. Shikoni faqen e bashkisë për orarin aktual.',
      es: 'Llame al 800-354-0365 para recibir información gratuita y confidencial y obtener referencias a servicios legales de inmigración. Consulte la página de la ciudad para ver el horario vigente.',
    },
    source: 'NYC Mayor’s Office of Immigrant Affairs',
    url: 'https://www.nyc.gov/site/immigrants/legal-resources/moia-immigration-legal-support-hotline.page',
  },
  {
    id: 5,
    name: { en: 'We Speak NYC', sq: 'We Speak NYC', es: 'We Speak NYC' },
    category: 'Language learning',
    borough: 'citywide-online',
    description: {
      en: 'Free English conversation classes for learners age 16 and older, with online and in-person options.',
      sq: 'Kurse falas bisede në anglisht për personat 16 vjeç e lart, në internet ose në klasë.',
      es: 'Clases gratuitas de conversación en inglés para personas de 16 años o más, en línea o en persona.',
    },
    source: 'ACCESS NYC',
    url: 'https://access.nyc.gov/programs/we-speak-nyc/',
    localizedUrls: { es: 'https://access.nyc.gov/es/programs/we-speak-nyc/' },
  },
  {
    id: 6,
    name: { en: 'IDNYC', sq: 'IDNYC', es: 'IDNYC' },
    category: 'ID & basic needs',
    borough: 'citywide',
    description: {
      en: 'A free city photo ID for NYC residents age 10 and older, regardless of immigration status. Check what documents you need before applying.',
      sq: 'Kartë identiteti falas me fotografi për banorët e Nju Jorkut 10 vjeç e lart, pavarësisht statusit të emigracionit. Kontrolloni dokumentet e nevojshme para aplikimit.',
      es: 'Identificación municipal gratuita con foto para residentes de NYC de 10 años o más, sin importar su situación migratoria. Revise qué documentos necesita antes de solicitarla.',
    },
    source: 'ACCESS NYC',
    url: 'https://access.nyc.gov/programs/idnyc/',
    localizedUrls: {
      es: 'https://access.nyc.gov/es/programs/idnyc/',
      sq: 'https://www.nyc.gov/assets/idnyc/downloads/pdf/IDNYC_Applicant_Document_Guide-Rev052025_Albanian.pdf',
    },
  },
  {
    id: 7,
    name: { en: 'Community Food Connection', sq: 'Community Food Connection: ushqim falas', es: 'Conexión de Alimentos Comunitarios' },
    category: 'ID & basic needs',
    borough: 'citywide',
    description: {
      en: 'Find free groceries or meals at a food pantry or community kitchen. Check the location’s hours before going.',
      sq: 'Gjeni ushqime ose vakte falas në një qendër shpërndarjeje ushqimore ose kuzhinë komunitare. Kontrolloni orarin para se të shkoni.',
      es: 'Encuentre alimentos o comidas gratis en una despensa de alimentos o un comedor comunitario. Consulte el horario del lugar antes de ir.',
    },
    source: 'ACCESS NYC',
    url: 'https://access.nyc.gov/programs/emergency-food-assistance/',
    localizedUrls: { es: 'https://access.nyc.gov/es/programs/emergency-food-assistance/' },
  },
  {
    id: 8,
    name: { en: 'Homebase', sq: 'Homebase', es: 'Homebase' },
    category: 'Housing',
    borough: 'citywide',
    description: {
      en: 'If you are at risk of losing your housing, contact a local Homebase office for an eligibility review and help finding eviction prevention or other housing resources.',
      sq: 'Nëse rrezikoni të humbni banesën, kontaktoni një zyrë lokale të Homebase. Stafi mund të kontrollojë nëse plotësoni kushtet dhe t’ju ndihmojë të gjeni shërbime për parandalimin e dëbimit ose ndihmë tjetër për strehimin.',
      es: 'Si corre el riesgo de perder su vivienda, comuníquese con una oficina local de Homebase. Pueden revisar si reúne los requisitos y ayudarle a encontrar servicios para prevenir el desalojo u otros recursos de vivienda.',
    },
    source: 'ACCESS NYC',
    url: 'https://access.nyc.gov/programs/homebase/',
    localizedUrls: { es: 'https://access.nyc.gov/es/programs/homebase/' },
  },
  {
    id: 9,
    name: { en: 'NYC Housing Connect', sq: 'NYC Housing Connect', es: 'NYC Housing Connect' },
    category: 'Housing',
    borough: 'citywide-online',
    description: {
      en: 'Browse NYC affordable housing lotteries. Check each listing’s income rules and deadline before applying.',
      sq: 'Shikoni shortet për banesa me kosto të përballueshme në Nju Jork. Para se të aplikoni, kontrolloni kushtet për të ardhurat dhe afatin e secilit njoftim.',
      es: 'Explore las loterías de vivienda asequible de NYC. Antes de presentar una solicitud, revise los requisitos de ingresos y la fecha límite de cada convocatoria.',
    },
    source: 'ACCESS NYC',
    url: 'https://access.nyc.gov/programs/nyc-housing-connect/',
    localizedUrls: { es: 'https://access.nyc.gov/es/programs/nyc-housing-connect/' },
  },
  {
    id: 10,
    name: { en: 'NYC Workers’ Bill of Rights', sq: 'Të drejtat e punonjësve në Nju Jork', es: 'Carta de Derechos de los Trabajadores de NYC' },
    category: 'Legal',
    borough: 'citywide',
    description: {
      en: 'The city’s guide to workplace protections, including pay and leave. If you work in NYC, you have rights regardless of immigration status. See the official guide for details and how to report a problem.',
      sq: 'Udhëzues i bashkisë për të drejtat në punë, përfshirë pagën dhe lejet. Nëse punoni në Nju Jork, keni të drejta pavarësisht statusit të emigracionit. Shikoni udhëzuesin për hollësi dhe për të mësuar si të raportoni një problem.',
      es: 'Guía municipal sobre las protecciones en el trabajo, incluidos el salario y los permisos. Si trabaja en NYC, tiene derechos sin importar su situación migratoria. Consulte la guía para ver los detalles y saber cómo denunciar un problema.',
    },
    source: 'NYC Consumer and Worker Protection',
    url: 'https://www.nyc.gov/site/dca/workers/workersrights/know-your-worker-rights.page',
  },
  {
    id: 11,
    name: { en: 'Family Welcome Centers', sq: 'Qendrat e mirëpritjes për familjet', es: 'Centros de Bienvenida a las Familias' },
    category: 'Education',
    borough: 'citywide',
    description: {
      en: 'Get help enrolling a child in a NYC public school. Find a center and check which documents to bring.',
      sq: 'Merrni ndihmë për të regjistruar një fëmijë në një shkollë publike të Nju Jorkut. Gjeni një qendër dhe kontrolloni çfarë dokumentesh duhet të merrni me vete.',
      es: 'Reciba ayuda para inscribir a un niño en una escuela pública de NYC. Busque un centro y revise qué documentos debe llevar.',
    },
    source: 'NYC Public Schools',
    url: 'https://www.schools.nyc.gov/enrollment/enrollment-help/family-welcome-centers',
  },
  {
    id: 12,
    name: { en: 'NYC Public Libraries', sq: 'Bibliotekat publike të Nju Jorkut', es: 'Bibliotecas públicas de NYC' },
    category: 'Education',
    borough: 'citywide',
    description: {
      en: 'Find your library system, a nearby branch, and information about library cards. NYC has separate library systems for Brooklyn, Queens, and the Bronx, Manhattan, and Staten Island.',
      sq: 'Gjeni rrjetin e bibliotekave, degën më të afërt dhe informacion për kartën e bibliotekës. Nju Jorku ka tre rrjete: një për Brooklyn, një për Queens dhe një për Bronx, Manhattan dhe Staten Island.',
      es: 'Encuentre su sistema de bibliotecas, una sucursal cercana e información sobre tarjetas de biblioteca. NYC tiene tres sistemas: uno para Brooklyn, uno para Queens y uno para el Bronx, Manhattan y Staten Island.',
    },
    source: 'NYC311',
    url: 'https://portal.311.nyc.gov/article/?kanumber=KA-01065',
  },
  {
    id: 13,
    name: { en: 'NYC311', sq: 'NYC311', es: 'NYC311' },
    category: 'City services',
    borough: 'citywide-online',
    description: {
      en: 'Call 311 or go online for non-emergency city services and information. On the phone, you can ask for an interpreter.',
      sq: 'Për shërbime dhe informacion nga bashkia në raste jo urgjente, telefononi 311 ose përdorni faqen në internet. Në telefon mund të kërkoni një përkthyes.',
      es: 'Llame al 311 o visite el sitio web para obtener información y servicios municipales que no sean de emergencia. Por teléfono puede pedir un intérprete.',
    },
    source: 'NYC311',
    url: 'https://portal.311.nyc.gov/about-nyc-311/',
    localizedUrls: { es: 'https://portal.311.nyc.gov/article/?kanumber=KA-03547' },
  },
  {
    id: 14,
    name: { en: 'Free interpretation at NYC agencies', sq: 'Përkthim gojor falas në zyrat e bashkisë', es: 'Interpretación gratuita en agencias de NYC' },
    category: 'Language learning',
    borough: 'citywide',
    description: {
      en: 'Ask for a free interpreter when you contact a city agency. You can show the city’s “I Speak” card to tell staff which language you need.',
      sq: 'Kur kontaktoni një zyrë të bashkisë, kërkoni një përkthyes falas. Mund të tregoni kartën “Unë flas” për t’i treguar stafit se në cilën gjuhë keni nevojë për ndihmë.',
      es: 'Pida un intérprete gratuito cuando se comunique con una agencia municipal. Puede mostrar la tarjeta «Yo hablo» para indicar al personal el idioma que necesita.',
    },
    source: 'NYC Mayor’s Office of Immigrant Affairs',
    url: 'https://www.nyc.gov/site/immigrants/language-needs/language-access-hub.page',
    localizedUrls: {
      sq: 'https://www.nyc.gov/assets/immigrants/downloads/pdf/Language-access-Albanian.pdf',
      es: 'https://www.nyc.gov/assets/immigrants/downloads/pdf/language-needs/I-Speak-card-Spanish.pdf',
    },
  },
  {
    id: 15,
    name: { en: 'Fair Fares NYC', sq: 'Fair Fares NYC', es: 'Fair Fares NYC' },
    category: 'ID & basic needs',
    borough: 'citywide',
    description: {
      en: 'Eligible New Yorkers with low incomes can save half on subway fares and eligible bus rides. Check the city’s current eligibility rules before applying.',
      sq: 'Banorët e Nju Jorkut me të ardhura të ulëta që plotësojnë kushtet mund të paguajnë gjysmën e tarifës për metro dhe për linjat e autobusëve që mbulon programi. Kontrolloni kushtet aktuale para aplikimit.',
      es: 'Los neoyorquinos de bajos ingresos que reúnen los requisitos pueden pagar la mitad de la tarifa del metro y de los viajes en autobuses elegibles. Consulte los requisitos vigentes antes de solicitar el descuento.',
    },
    source: 'ACCESS NYC',
    url: 'https://access.nyc.gov/programs/fair-fares/',
    localizedUrls: { es: 'https://access.nyc.gov/es/programs/fair-fares/' },
  },
];
