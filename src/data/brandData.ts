export interface RegionalHub {
  id: string;
  city: string;
  postcodePrefix: string;
  region: string;
  highlights: string[];
  services: string[];
  mapX: number;
  mapY: number;
}

export const REGIONAL_HUBS: RegionalHub[] = [
  {
    id: 'strasbourg',
    city: 'Strasbourg',
    postcodePrefix: '67000',
    region: 'Grand Est',
    highlights: ['Historic birthplace of McDonald’s France (September 17, 1979)', 'Dine-in reusable tableware', 'McCafé & McDrive'],
    services: ['Click & Collect', 'Table Service', 'McCafé', 'Breakfast'],
    mapX: 82,
    mapY: 31,
  },
  {
    id: 'paris',
    city: 'Paris & Île-de-France',
    postcodePrefix: '75001',
    region: 'Île-de-France',
    highlights: ['Flagship urban dining rooms including Champs-Élysées & Saint-Lazare', 'Digital ordering kiosks', 'Extended evening service'],
    services: ['Click & Collect', 'Table Service', 'McCafé', 'Delivery Partners'],
    mapX: 54,
    mapY: 28,
  },
  {
    id: 'lille',
    city: 'Lille',
    postcodePrefix: '59000',
    region: 'Hauts-de-France',
    highlights: ['Northern France hub near regional potato farming partners', 'Family dining & Happy Meal spaces', 'McDrive & Click & Collect'],
    services: ['Click & Collect', 'McDrive', 'Breakfast', 'Table Service'],
    mapX: 56,
    mapY: 13,
  },
  {
    id: 'nantes',
    city: 'Nantes',
    postcodePrefix: '44000',
    region: 'Pays de la Loire',
    highlights: ['Western agricultural supply corridor', 'McCafé bakery counter', 'Reusable dine-in tableware'],
    services: ['Click & Collect', 'McCafé', 'McDrive', 'Table Service'],
    mapX: 25,
    mapY: 42,
  },
  {
    id: 'lyon',
    city: 'Lyon',
    postcodePrefix: '69001',
    region: 'Auvergne-Rhône-Alpes',
    highlights: ['City center & metropolitan drive restaurants', 'Full 12-category menu & McCafé', 'Digital ordering kiosks'],
    services: ['Click & Collect', 'McCafé', 'Table Service', 'Delivery Partners'],
    mapX: 69,
    mapY: 57,
  },
  {
    id: 'bordeaux',
    city: 'Bordeaux',
    postcodePrefix: '33000',
    region: 'Nouvelle-Aquitaine',
    highlights: ['Southwest regional restaurants & McDrive', 'Morning P’tit Déj’ service', 'Reusable tableware program'],
    services: ['Click & Collect', 'McDrive', 'Breakfast', 'McCafé'],
    mapX: 31,
    mapY: 66,
  },
  {
    id: 'toulouse',
    city: 'Toulouse',
    postcodePrefix: '31000',
    region: 'Occitanie',
    highlights: ['Metro & suburban family restaurants', 'Full Happy Meal book & toy program', 'Click & Collect'],
    services: ['Click & Collect', 'McDrive', 'Table Service', 'Breakfast'],
    mapX: 46,
    mapY: 79,
  },
  {
    id: 'marseille',
    city: 'Marseille',
    postcodePrefix: '13001',
    region: 'Provence-Alpes-Côte d’Azur',
    highlights: ['Mediterranean urban & coastal restaurants', 'Extended evening service & McCafé', 'Table service'],
    services: ['Click & Collect', 'McCafé', 'Table Service', 'Delivery Partners'],
    mapX: 73,
    mapY: 81,
  },
  {
    id: 'nice',
    city: 'Nice',
    postcodePrefix: '06000',
    region: 'Provence-Alpes-Côte d’Azur',
    highlights: ['Côte d’Azur city & promenade restaurants', 'McCafé cold drinks & smoothies', 'Digital kiosks'],
    services: ['Click & Collect', 'McCafé', 'Breakfast', 'Table Service'],
    mapX: 86,
    mapY: 77,
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-prices',
    question: 'Why do menu prices vary between McDonald’s France restaurants?',
    answer: 'McDonald’s France restaurants are predominantly operated by independent local franchisees who set retail prices based on local operating conditions. Because prices vary by location, check your selected restaurant directly on mcdonalds.fr or in-store ordering kiosks for exact local pricing.',
  },
  {
    id: 'faq-breakfast',
    question: 'What hours is the Breakfast (P’tit Déj’) menu served?',
    answer: 'Breakfast classics such as Egg & Bacon McMuffin, Egg & Cheese McMuffin, McGriddles, and viennoiseries are typically served in the morning until around 10:30 AM, though exact opening and transition times vary by individual restaurant.',
  },
  {
    id: 'faq-allergens',
    question: 'Where can I check verified ingredient and allergen information?',
    answer: 'Every product detail page lists key ingredients and major declared allergens from the 14 regulated allergens. Because kitchens handle wheat, dairy, eggs, mustard, sesame, fish, and nuts across shared preparation zones, always verify current allergen charts on mcdonalds.fr or with restaurant staff.',
  },
  {
    id: 'faq-vegetarian',
    question: 'Which vegetarian options are available permanently in France?',
    answer: 'McDonald’s France offers permanent plant-based Veggie McPlant Nuggets (developed with Beyond Meat), McWrap Veggie, P’tit Wrap Ranch Veggie, Salade Veggie, Classic French Fries, Deluxe Potatoes, and Egg & Cheese McMuffin during breakfast.',
  },
  {
    id: 'faq-tableware',
    question: 'How does reusable tableware work for dine-in orders?',
    answer: 'Since 2022, McDonald’s France has replaced disposable single-use dine-in packaging with washable, reusable cups, fry containers, and baskets across restaurants in alignment with France’s circular-economy AGEC framework. Simply place reusable items in the dedicated sorting stations after dining.',
  },
];

export interface HeritageMilestone {
  year: string;
  title: string;
  summary: string;
}

export const HERITAGE_MILESTONES: HeritageMilestone[] = [
  {
    year: '1979',
    title: 'First French Restaurant Opens in Strasbourg',
    summary: 'On September 17, 1979, McDonald’s opened its first restaurant in France in Strasbourg, introducing fast, welcoming service alongside adapted recipes for French diners.',
  },
  {
    year: '2007',
    title: 'Expansion of McCafé Across France',
    summary: 'McCafé counters brought barista-pulled 100% Arabica espresso, butter croissants, macarons, and French pastries directly into McDonald’s dining rooms.',
  },
  {
    year: '2022',
    title: 'Nationwide Reusable Dine-In Tableware',
    summary: 'McDonald’s France led the transition away from single-use dine-in packaging by equipping restaurants nationwide with durable, washable reusable tableware.',
  },
  {
    year: 'Today',
    title: 'Over 80% French Agricultural Sourcing',
    summary: 'Through multi-year partnerships with French farming cooperatives and ranchers—supported by tools like Boviwell for cattle welfare—more than 80% of core raw ingredients originate from French agriculture.',
  },
];
