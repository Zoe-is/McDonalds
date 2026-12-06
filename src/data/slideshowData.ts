export type BrandThemeKey = 'black' | 'red' | 'yellow' | 'white';

export type SlidePresentationMode = 'cutout' | 'high-key-white' | 'full-bleed-dark';

export interface BrandThemeTokens {
  key: BrandThemeKey;
  backgroundHex: '#27251F' | '#DA291C' | '#FFC72C' | '#FFFFFF';
  textHex: '#FFFFFF' | '#27251F';
  kickerHex: '#FFC72C' | '#DA291C' | '#27251F';
  buttonBgHex: '#DA291C' | '#FFC72C' | '#27251F';
  buttonTextHex: '#FFFFFF' | '#27251F';
  accentGlowHex: '#FFC72C' | '#DA291C' | '#FFFFFF';
}

export const BRAND_THEMES: Record<BrandThemeKey, BrandThemeTokens> = {
  black: {
    key: 'black',
    backgroundHex: '#27251F',
    textHex: '#FFFFFF',
    kickerHex: '#FFC72C',
    buttonBgHex: '#DA291C',
    buttonTextHex: '#FFFFFF',
    accentGlowHex: '#FFC72C',
  },
  red: {
    key: 'red',
    backgroundHex: '#DA291C',
    textHex: '#FFFFFF',
    kickerHex: '#FFC72C',
    buttonBgHex: '#FFC72C',
    buttonTextHex: '#27251F',
    accentGlowHex: '#FFC72C',
  },
  yellow: {
    key: 'yellow',
    backgroundHex: '#FFC72C',
    textHex: '#27251F',
    kickerHex: '#DA291C',
    buttonBgHex: '#27251F',
    buttonTextHex: '#FFFFFF',
    accentGlowHex: '#FFFFFF',
  },
  white: {
    key: 'white',
    backgroundHex: '#FFFFFF',
    textHex: '#27251F',
    kickerHex: '#DA291C',
    buttonBgHex: '#DA291C',
    buttonTextHex: '#FFFFFF',
    accentGlowHex: '#FFC72C',
  },
};

export interface FoodSlide {
  id: string;
  productLabel: string;
  shortTabLabel: string;
  categoryLabel: string;
  headline: string;
  subtitle?: string;
  ctaLabel: string;
  ctaPath: string;
  imageUrl: string;
  imageAlt: string;
  theme: BrandThemeKey;
  presentation: SlidePresentationMode;
}

export const FOOD_SLIDES: FoodSlide[] = [
  {
    id: 'big-mac',
    productLabel: 'Big Mac',
    shortTabLabel: 'Big Mac',
    categoryLabel: 'Signature Burger',
    headline: 'THE TASTE YOU LOVE.',
    subtitle: 'Discover the iconic Big Mac.',
    ctaLabel: 'EXPLORE MENU',
    ctaPath: '/menu/big-mac',
    imageUrl:
      'https://s7d1.scene7.com/is/image/mcdonalds/DC_202302_0005-999_BigMac_1564x1564-1?wid=1200&fmt=png-alpha',
    imageAlt:
      'Authentic McDonald’s Big Mac with two pure beef patties, special sauce, lettuce, melted cheddar, pickles, and sesame bun',
    theme: 'black',
    presentation: 'cutout',
  },
  {
    id: 'french-fries',
    productLabel: 'French Fries',
    shortTabLabel: 'Fries',
    categoryLabel: 'Sides & Classics',
    headline: 'GOLDEN. CRISPY. ICONIC.',
    subtitle: 'Cut from selected potatoes, fried golden crisp and lightly salted.',
    ctaLabel: 'DISCOVER MORE',
    ctaPath: '/menu/classic-french-fries',
    imageUrl:
      'https://s7d1.scene7.com/is/image/mcdonalds/DC_202002_6050_SmallFrenchFries_Standing_1564x1564-1?wid=1200&fmt=png-alpha',
    imageAlt:
      'Authentic McDonald’s golden crispy French fries served upright in the iconic red carton',
    theme: 'red',
    presentation: 'cutout',
  },
  {
    id: 'chicken-mcnuggets',
    productLabel: 'Chicken McNuggets',
    shortTabLabel: 'McNuggets',
    categoryLabel: 'Crispy Chicken',
    headline: 'CRISP OUTSIDE. TENDER INSIDE.',
    subtitle: 'Golden tempura-battered 100% chicken breast bites made to share.',
    ctaLabel: 'EXPLORE NUGGETS',
    ctaPath: '/menu/chicken-mcnuggets',
    imageUrl:
      'https://s7d1.scene7.com/is/image/mcdonalds/t-mcdonalds-Chicken-McNuggets-10pc?wid=1200&fmt=png-alpha',
    imageAlt:
      'Authentic McDonald’s Chicken McNuggets with crisp golden tempura coating',
    theme: 'white',
    presentation: 'high-key-white',
  },
  {
    id: 'mcchicken',
    productLabel: 'McChicken',
    shortTabLabel: 'McChicken',
    categoryLabel: 'Chicken Classics',
    headline: 'CRISP. SAVORY. TIMELESS.',
    subtitle: 'Golden breaded chicken paired with crisp lettuce and McChicken sauce.',
    ctaLabel: 'VIEW McCHICKEN',
    ctaPath: '/menu/mcchicken',
    imageUrl:
      'https://eu-images.contentstack.com/v3/assets/blt5004e64d3579c43f/blt2b9f23635d3d4666/667e822f982cf0189890b966/McChicken_GLOBAL_400x400px_300DPI_V4.png?auto=webp&width=1000',
    imageAlt:
      'Authentic McDonald’s France McChicken burger with crispy breaded chicken, iceberg lettuce, and sesame seed bun',
    theme: 'yellow',
    presentation: 'cutout',
  },
  {
    id: 'filet-o-fish',
    productLabel: 'Filet-O-Fish',
    shortTabLabel: 'Filet-O-Fish',
    categoryLabel: 'Wild-Caught Fish',
    headline: 'FLAKY FISH. TANGY TARTAR.',
    subtitle: 'Crispy Alaskan pollock fillet with melted cheddar on a steamed bun.',
    ctaLabel: 'DISCOVER FILET-O-FISH',
    ctaPath: '/menu/filet-o-fish',
    imageUrl:
      'https://s7d1.scene7.com/is/image/mcdonalds/t-mcdonalds-Filet-O-Fish?wid=1200&fmt=png-alpha',
    imageAlt:
      'Authentic McDonald’s Filet-O-Fish sandwich on a soft steamed bun with tartar sauce and cheddar',
    theme: 'black',
    presentation: 'full-bleed-dark',
  },
  {
    id: 'royal-cheese',
    productLabel: 'Royal Cheese',
    shortTabLabel: 'Royal Cheese',
    categoryLabel: 'Beef Classics',
    headline: 'BOLD BEEF. MELTED CHEDDAR.',
    subtitle: 'Quarter-pound style 100% pure beef patty layered with double melted cheddar.',
    ctaLabel: 'EXPLORE BURGERS',
    ctaPath: '/menu/royal-cheese',
    imageUrl:
      'https://s7d1.scene7.com/is/image/mcdonalds/DC_202201_0007-005_QuarterPounderwithCheese_1564x1564-1?wid=1200&fmt=png-alpha',
    imageAlt:
      'Authentic McDonald’s Royal Cheese quarter-pounder beef burger with double cheddar, pickles, and onions',
    theme: 'red',
    presentation: 'cutout',
  },
  {
    id: 'breakfast-mcmuffin',
    productLabel: 'Egg McMuffin',
    shortTabLabel: 'McMuffin',
    categoryLabel: "Breakfast P'tit Déj'",
    headline: 'MORNINGS DONE RIGHT.',
    subtitle: 'Freshly cracked egg and melted cheddar served inside a toasted English muffin.',
    ctaLabel: 'EXPLORE BREAKFAST',
    ctaPath: '/breakfast',
    imageUrl:
      'https://s7d1.scene7.com/is/image/mcdonalds/DC_202004_0046_EggMcMuffin_1564x1564-1?wid=1200&fmt=png-alpha',
    imageAlt:
      'Authentic McDonald’s Egg McMuffin breakfast sandwich with egg, bacon, and melted cheddar',
    theme: 'yellow',
    presentation: 'cutout',
  },
  {
    id: 'double-cheeseburger',
    productLabel: 'Cheeseburgers',
    shortTabLabel: 'Cheeseburger',
    categoryLabel: 'Beef Classics',
    headline: 'DOUBLE SEARED. PURE CLASSIC.',
    subtitle: 'Two 100% pure beef patties stacked with melted cheddar, pickles, and onions.',
    ctaLabel: 'VIEW CHEESEBURGER',
    ctaPath: '/menu/double-cheeseburger',
    imageUrl:
      'https://s7d1.scene7.com/is/image/mcdonalds/t-mcdonalds-Double-Cheeseburger?wid=1200&fmt=png-alpha',
    imageAlt:
      'Authentic McDonald’s Double Cheeseburger with two pure beef patties and melted cheddar slices',
    theme: 'black',
    presentation: 'full-bleed-dark',
  },
  {
    id: 'mcflurry',
    productLabel: 'McFlurry',
    shortTabLabel: 'McFlurry',
    categoryLabel: 'Desserts & Ice Cream',
    headline: 'SWIRLED TO PERFECTION.',
    subtitle: 'Velvety vanilla soft-serve ice cream blended with crunchy Oreo cookie pieces.',
    ctaLabel: 'DISCOVER DESSERTS',
    ctaPath: '/menu/mcflurry',
    imageUrl:
      'https://s7d1.scene7.com/is/image/mcdonalds/DC_202002_3832_OREOMcFlurry_1564x1564-1?wid=1200&fmt=png-alpha',
    imageAlt:
      'Authentic McDonald’s OREO McFlurry swirled ice cream cup with crushed Oreo cookies',
    theme: 'yellow',
    presentation: 'cutout',
  },
  {
    id: 'coca-cola',
    productLabel: 'Coca-Cola',
    shortTabLabel: 'Coca-Cola',
    categoryLabel: 'Cold Drinks',
    headline: 'ICE-COLD REFRESHMENT.',
    subtitle: 'Crisp sparkling Coca-Cola poured over ice to pair with every meal.',
    ctaLabel: 'VIEW COLD DRINKS',
    ctaPath: '/menu/coca-cola',
    imageUrl:
      'https://s7d1.scene7.com/is/image/mcdonalds/DC_202112_0521_MediumCoke_Glass_1564x1564-1?wid=1200&fmt=png-alpha',
    imageAlt:
      'Authentic McDonald’s chilled Coca-Cola drink poured over ice in a clear glass',
    theme: 'red',
    presentation: 'cutout',
  },
];
