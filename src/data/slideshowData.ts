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
    id: 'big-mac-meal',
    productLabel: 'Big Mac Meal',
    shortTabLabel: 'Big Mac Meal',
    categoryLabel: 'Signature Menu Best Of',
    headline: 'THE ICONIC BIG MAC MEAL.',
    subtitle:
      'Two 100% pure beef patties and signature Big Mac sauce paired with golden French fries and an ice-cold Coca-Cola.',
    ctaLabel: 'Explore Big Mac',
    ctaPath: '/menu/big-mac',
    imageUrl:
      'https://s7d1.scene7.com/is/image/mcdonalds/DC_202409_8936_EVM_M_BigMac_Coke_Glassv26_1564x1564?wid=1200&fmt=png-alpha',
    imageAlt:
      'Official McDonald’s Big Mac Meal featuring the Big Mac burger, medium golden French fries, and a chilled Coca-Cola glass',
    theme: 'black',
    presentation: 'cutout',
  },
  {
    id: 'royal-cheese-meal',
    productLabel: 'Royal Cheese Meal',
    shortTabLabel: 'Royal Cheese',
    categoryLabel: 'Beef Classics Meal',
    headline: 'BOLD BEEF. MELTED CHEDDAR.',
    subtitle:
      'Quarter-pound 100% pure beef topped with double melted cheddar, crispy golden fries, and a classic Coca-Cola.',
    ctaLabel: 'Explore Royal Cheese',
    ctaPath: '/menu/royal-cheese',
    imageUrl:
      'https://s7d1.scene7.com/is/image/mcdonalds/DC_202403_8941_EVM_M_QuarterPounderCheese_Coke_Glassv26_1564x1564?wid=1200&fmt=png-alpha',
    imageAlt:
      'Official McDonald’s Royal Cheese Quarter Pounder with Cheese Meal served with golden French fries and Coca-Cola',
    theme: 'red',
    presentation: 'cutout',
  },
  {
    id: 'mcnuggets-meal',
    productLabel: 'Chicken McNuggets Meal',
    shortTabLabel: 'McNuggets',
    categoryLabel: 'Crispy Chicken Meal',
    headline: 'CRISP OUTSIDE. TENDER INSIDE.',
    subtitle:
      'Golden tempura-battered 100% chicken breast McNuggets served alongside golden fries and a cold Coca-Cola.',
    ctaLabel: 'Explore McNuggets',
    ctaPath: '/menu/chicken-mcnuggets',
    imageUrl:
      'https://s7d1.scene7.com/is/image/mcdonalds/DC_202403_8946_EVM_M_10McNuggets_Coke_Glassv26_1564x1564?wid=1200&fmt=png-alpha',
    imageAlt:
      'Official McDonald’s Chicken McNuggets Meal with 10 McNuggets, golden French fries, and an iced Coca-Cola',
    theme: 'white',
    presentation: 'high-key-white',
  },
  {
    id: 'mccrispy-meal',
    productLabel: 'McCrispy Meal',
    shortTabLabel: 'McCrispy',
    categoryLabel: 'Crispy Chicken Menu',
    headline: 'CRUNCHY FILLET. FULL MEAL.',
    subtitle:
      'Juicy crispy chicken fillet on a warm toasted bun paired with golden French fries and a refreshing cold drink.',
    ctaLabel: 'Explore McCrispy',
    ctaPath: '/menu/mccrispy',
    imageUrl:
      'https://s7d1.scene7.com/is/image/mcdonalds/DC_202212_0114_EVM_M_SpicyCrispyChickenSandwich_PotatoBun_1564x1564-1?wid=1200&fmt=png-alpha',
    imageAlt:
      'Official McDonald’s McCrispy Chicken Sandwich Meal with crispy chicken burger, golden fries, and cold soft drink',
    theme: 'yellow',
    presentation: 'cutout',
  },
  {
    id: 'filet-o-fish-meal',
    productLabel: 'Filet-O-Fish Meal',
    shortTabLabel: 'Filet-O-Fish',
    categoryLabel: 'Wild-Caught Fish Meal',
    headline: 'FLAKY FISH. COMPLETE MENU.',
    subtitle:
      'Wild-caught Alaskan pollock fillet with melted cheddar and tangy tartar sauce, served with fries and crisp lemon-lime soda.',
    ctaLabel: 'View Filet-O-Fish',
    ctaPath: '/menu/filet-o-fish',
    imageUrl:
      'https://s7d1.scene7.com/is/image/mcdonalds/DC_202307_8944_EVM_M_Filet-O-Fish_Sprite_1564x1564-1?wid=1200&fmt=png-alpha',
    imageAlt:
      'Official McDonald’s Filet-O-Fish Meal with steamed bun fish sandwich, golden fries, and Sprite',
    theme: 'black',
    presentation: 'cutout',
  },
  {
    id: 'bacon-mcgriddles-meal',
    productLabel: 'Bacon & Egg McGriddles Meal',
    shortTabLabel: 'Bacon McGriddles',
    categoryLabel: "Breakfast P'tit Déj' Meal",
    headline: 'MORNINGS DONE RIGHT.',
    subtitle:
      'Warm maple-flavored griddle cakes with smoky bacon, free-range egg, and melted cheese alongside hash browns and hot coffee.',
    ctaLabel: 'Explore Breakfast',
    ctaPath: '/breakfast',
    imageUrl:
      'https://s7d1.scene7.com/is/image/mcdonalds/DC_202603_9840_EVM_HB_BaconEggCheeseMcGriddle_1564x1564?wid=1200&fmt=png-alpha',
    imageAlt:
      'Official McDonald’s Bacon, Egg & Cheese McGriddles Breakfast Meal with crispy hash brown and brewed McCafé coffee',
    theme: 'red',
    presentation: 'cutout',
  },
  {
    id: 'sausage-mcgriddles-meal',
    productLabel: 'Sausage & Egg McGriddles Meal',
    shortTabLabel: 'Morning Classic',
    categoryLabel: 'Breakfast Combo',
    headline: 'SWEET GRIDDLE. SAVORY START.',
    subtitle:
      'Savory patty, folded egg, and cheddar between soft griddle cakes paired with a golden hash brown and freshly brewed Arabica coffee.',
    ctaLabel: 'Morning Menu',
    ctaPath: '/menu/mcgriddles-bacon-egg',
    imageUrl:
      'https://s7d1.scene7.com/is/image/mcdonalds/DC_202603_9842_EVM_HB_SausageEggCheeseMcGriddle_1564x1564?wid=1200&fmt=png-alpha',
    imageAlt:
      'Official McDonald’s Sausage, Egg & Cheese McGriddles Breakfast Meal with hash brown and hot coffee cup',
    theme: 'yellow',
    presentation: 'cutout',
  },
  {
    id: 'happy-meal',
    productLabel: 'Happy Meal',
    shortTabLabel: 'Happy Meal',
    categoryLabel: 'Family Menu',
    headline: 'MADE FOR FAMILY SMILES.',
    subtitle:
      'Classic hamburger or Chicken McNuggets served with golden fries, crisp apple slices, drink, and a book or toy.',
    ctaLabel: 'View Happy Meal',
    ctaPath: '/menu/happy-meal-burger',
    imageUrl:
      'https://s7d1.scene7.com/is/image/mcdonalds/DC_202606_6975_HamburgerHappyMeal_AppleSlices_WhiteMilkCarton_Left_1564x1564?wid=1200&fmt=png-alpha',
    imageAlt:
      'Official McDonald’s Happy Meal red box with hamburger, fries, apple slices, and milk carton',
    theme: 'white',
    presentation: 'high-key-white',
  },
];
