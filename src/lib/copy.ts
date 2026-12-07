import type { Locale, Category } from '../data/resources';

export const languageNames: Record<Locale, string> = { en: 'English', sq: 'Shqip', es: 'Español' };
export const categoryNames: Record<Locale, Record<Category, string>> = {
  en: {
    Employment: 'Employment', Healthcare: 'Health care', Legal: 'Legal help',
    'Language learning': 'Language & interpretation', 'ID & basic needs': 'ID & basic needs',
    Housing: 'Housing', Education: 'Education', 'City services': 'City services',
  },
  sq: {
    Employment: 'Punësim', Healthcare: 'Kujdes shëndetësor', Legal: 'Ndihmë juridike',
    'Language learning': 'Gjuhë dhe përkthim gojor', 'ID & basic needs': 'Dokumente identifikimi dhe nevoja bazë',
    Housing: 'Strehim', Education: 'Arsim', 'City services': 'Shërbime të qytetit',
  },
  es: {
    Employment: 'Empleo', Healthcare: 'Atención médica', Legal: 'Ayuda legal',
    'Language learning': 'Idiomas e interpretación', 'ID & basic needs': 'Identificación y necesidades básicas',
    Housing: 'Vivienda', Education: 'Educación', 'City services': 'Servicios de la ciudad',
  },
};
type Copy = {
  skip: string; navigation: string; resources: string; start: string; signin: string; language: string;
  theme: string; system: string; light: string; dark: string; eyebrow: string; title: string; intro: string;
  browse: string; directory: string; search: string; placeholder: string; category: string;
  all: string; noResults: string; clear: string; citywide: string; online: string;
  source: string; sourceFor: string; localizedSource: string; startTitle: string; startIntro: string; call311: string;
  visit311: string; disclaimer: string; resultCount: (count: number) => string;
};
export const copy: Record<Locale, Copy> = {
  en: {
    skip: 'Skip to content', navigation: 'Main navigation', resources: 'Resources', start: 'Get started',
    signin: 'Sign in', language: 'Language', theme: 'Theme', system: 'System', light: 'Light', dark: 'Dark',
    eyebrow: 'New York City resource guide', title: 'Find help in New York City',
    intro: 'Find help with jobs, health care, legal services, English classes, and more. No account required.',
    browse: 'Browse resources', directory: 'Resource directory', search: 'Search resources',
    placeholder: 'Try résumé, food, or English', category: 'Category', all: 'All categories',
    noResults: 'No resources match. Try fewer words or clear your filters.', clear: 'Clear filters',
    citywide: 'Citywide', online: 'Citywide / online', source: 'Official source', sourceFor: 'Official source for', localizedSource: 'Official information in English',
    startTitle: 'Not sure where to start?',
    startIntro: 'NYC311 can help you find city services and figure out who to contact. You can ask for an interpreter when you call.',
    call311: 'Call 311', visit311: 'Visit NYC311',
    disclaimer: 'AccessLink is an independent resource guide, not a City of New York website.',
    resultCount: (n) => n === 1 ? '1 resource found' : n + ' resources found',
  },
  sq: {
    skip: 'Kalo te përmbajtja', navigation: 'Navigimi kryesor', resources: 'Burimet', start: 'Si të filloni',
    signin: 'Hyni', language: 'Gjuha', theme: 'Pamja', system: 'Sipas sistemit', light: 'E çelët', dark: 'E errët',
    eyebrow: 'Udhëzues për shërbimet në Nju Jork', title: 'Gjeni ndihmë në qytetin e Nju Jorkut',
    intro: 'Gjeni ndihmë për punësim, kujdes shëndetësor, shërbime juridike, kurse anglishteje dhe më shumë. Nuk ju duhet llogari.',
    browse: 'Shfletoni burimet', directory: 'Lista e burimeve', search: 'Kërkoni burime',
    placeholder: 'Provoni «ushqim», «punë» ose «anglisht»', category: 'Kategoria', all: 'Të gjitha kategoritë',
    noResults: 'Nuk u gjet asnjë burim. Provoni me më pak fjalë ose hiqni filtrat.', clear: 'Hiqni filtrat',
    citywide: 'Në të gjithë qytetin', online: 'Në të gjithë qytetin / në internet',
    source: 'Burimi zyrtar', sourceFor: 'Burimi zyrtar për', localizedSource: 'Informacion zyrtar në shqip',
    startTitle: 'Nuk dini nga t’ia filloni?',
    startIntro: 'NYC311 ju ndihmon të gjeni shërbimet e qytetit dhe të mësoni se kë të kontaktoni. Kur telefononi, mund të kërkoni një përkthyes gojor.',
    call311: 'Telefononi 311', visit311: 'Vizitoni NYC311',
    disclaimer: 'AccessLink është një udhëzues i pavarur, jo një faqe zyrtare e qytetit të Nju Jorkut.',
    resultCount: (n) => n === 1 ? 'U gjet 1 burim' : 'U gjetën ' + n + ' burime',
  },
  es: {
    skip: 'Ir al contenido', navigation: 'Navegación principal', resources: 'Recursos', start: 'Por dónde empezar',
    signin: 'Iniciar sesión', language: 'Idioma', theme: 'Tema', system: 'Sistema', light: 'Claro', dark: 'Oscuro',
    eyebrow: 'Guía de recursos de la ciudad de Nueva York', title: 'Encuentra ayuda en la ciudad de Nueva York',
    intro: 'Encuentra ayuda con empleo, atención médica, servicios legales, clases de inglés y más. No necesitas una cuenta.',
    browse: 'Explorar recursos', directory: 'Directorio de recursos', search: 'Buscar recursos',
    placeholder: 'Prueba «comida», «empleo» o «inglés»', category: 'Categoría', all: 'Todas las categorías',
    noResults: 'No hay resultados. Prueba con menos palabras o borra los filtros.', clear: 'Borrar filtros',
    citywide: 'En toda la ciudad', online: 'En toda la ciudad / en línea', source: 'Fuente oficial', sourceFor: 'Fuente oficial de', localizedSource: 'Información oficial en español',
    startTitle: '¿No sabes por dónde empezar?',
    startIntro: 'NYC311 te ayuda a encontrar servicios municipales y saber con quién comunicarte. Puedes pedir un intérprete cuando llames.',
    call311: 'Llamar al 311', visit311: 'Visitar NYC311',
    disclaimer: 'AccessLink es una guía independiente, no un sitio oficial de la ciudad de Nueva York.',
    resultCount: (n) => n === 1 ? '1 recurso encontrado' : n + ' recursos encontrados',
  },
};
