import {
  MENU_CATEGORIES,
  MENU_PRODUCTS,
  type MenuCategory,
  type MenuProduct,
} from '../data/menuData';
import type { RegionalHub } from '../data/brandData';
import type { AppRoute } from '../components/SiteHeader';

export interface ParsedRoute {
  route: AppRoute;
  productId?: string;
  category?: MenuCategory | 'All';
  hasExplicitCategory?: boolean;
  missingPath?: string;
}

export function parseRoute(pathname: string, search = ''): ParsedRoute {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(search);
  const rawCategory = params.get('category');
  const matchedCategory = MENU_CATEGORIES.find((c) => c === rawCategory);

  if (cleanPath === '/') {
    return { route: 'home' };
  }
  if (cleanPath === '/menu') {
    return {
      route: 'menu',
      category: matchedCategory ?? 'All',
      hasExplicitCategory: Boolean(matchedCategory),
    };
  }
  if (cleanPath.startsWith('/menu/')) {
    const rawSlug = cleanPath.slice('/menu/'.length);
    if (!rawSlug || rawSlug.includes('/')) {
      return { route: 'not-found', missingPath: cleanPath };
    }
    let slug = rawSlug;
    try {
      slug = decodeURIComponent(rawSlug);
    } catch {
      return { route: 'not-found', missingPath: cleanPath };
    }
    const exists = MENU_PRODUCTS.some((p) => p.id === slug);
    if (!exists) {
      return { route: 'not-found', missingPath: cleanPath };
    }
    return { route: 'product', productId: slug };
  }
  if (cleanPath === '/breakfast') {
    return { route: 'breakfast' };
  }
  if (cleanPath === '/offers') {
    return { route: 'offers' };
  }
  if (cleanPath === '/about') {
    return { route: 'about' };
  }
  if (cleanPath === '/contact') {
    return { route: 'contact' };
  }
  return { route: 'not-found', missingPath: cleanPath };
}

export type SortOption = 'featured' | 'alpha-asc' | 'alpha-desc' | 'category';
export type DietaryFilter = 'all' | 'vegetarian' | 'limited';

export interface ProductFilterOptions {
  category: MenuCategory | 'All';
  query: string;
  sortBy: SortOption;
  dietaryFilter: DietaryFilter;
}

export interface TrayItem {
  key: string;
  productId: string;
  name: string;
  category: MenuCategory;
  variationLabel: string;
  quantity: number;
  photoAsset?: string;
}

export interface ContactFormValues {
  name: string;
  email: string;
  city: string;
  topic: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormValues, string>>;
}

export function filterAndSortProducts(
  products: MenuProduct[],
  options: ProductFilterOptions
): MenuProduct[] {
  const normalizedQuery = options.query.trim().toLowerCase();

  const filtered = products.filter((product) => {
    const matchesCategory =
      options.category === 'All' ||
      product.category === options.category ||
      Boolean(product.secondaryCategories?.includes(options.category));

    if (!matchesCategory) {
      return false;
    }

    if (options.dietaryFilter === 'vegetarian' && !product.isVegetarian) {
      return false;
    }

    if (options.dietaryFilter === 'limited' && !product.isLimitedTime) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      product.name,
      product.category,
      product.shortDescription,
      ...product.verifiedIngredients,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });

  const sorted = [...filtered];

  switch (options.sortBy) {
    case 'alpha-asc':
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'alpha-desc':
      sorted.sort((a, b) => b.name.localeCompare(a.name));
      break;
    case 'category':
      sorted.sort((a, b) => {
        const catCompare = a.category.localeCompare(b.category);
        return catCompare !== 0 ? catCompare : a.name.localeCompare(b.name);
      });
      break;
    case 'featured':
    default:
      sorted.sort((a, b) => {
        const aScore = (a.isFeatured ? 2 : 0) + (a.isLimitedTime ? 1 : 0);
        const bScore = (b.isFeatured ? 2 : 0) + (b.isLimitedTime ? 1 : 0);
        if (bScore !== aScore) {
          return bScore - aScore;
        }
        return a.name.localeCompare(b.name);
      });
      break;
  }

  return sorted;
}

export function getRelatedProducts(
  product: MenuProduct,
  allProducts: MenuProduct[],
  limit = 4
): MenuProduct[] {
  const sameCategory = allProducts.filter(
    (item) => item.id !== product.id && item.category === product.category
  );
  const secondaryMatch = allProducts.filter(
    (item) =>
      item.id !== product.id &&
      item.category !== product.category &&
      (item.secondaryCategories?.includes(product.category) ||
        product.secondaryCategories?.includes(item.category))
  );
  const featuredFallback = allProducts.filter(
    (item) =>
      item.id !== product.id &&
      item.category !== product.category &&
      !secondaryMatch.some((s) => s.id === item.id) &&
      item.isFeatured
  );

  return [...sameCategory, ...secondaryMatch, ...featuredFallback].slice(0, limit);
}

export function addItemToTray(
  tray: TrayItem[],
  product: MenuProduct,
  variationLabel: string
): TrayItem[] {
  const key = `${product.id}::${variationLabel}`;
  const existing = tray.find((item) => item.key === key);
  if (existing) {
    return tray.map((item) =>
      item.key === key ? { ...item, quantity: item.quantity + 1 } : item
    );
  }
  return [
    ...tray,
    {
      key,
      productId: product.id,
      name: product.name,
      category: product.category,
      variationLabel,
      quantity: 1,
      photoAsset: product.photoAsset,
    },
  ];
}

export function updateTrayItemQuantity(
  tray: TrayItem[],
  key: string,
  delta: number
): TrayItem[] {
  return tray
    .map((item) =>
      item.key === key ? { ...item, quantity: item.quantity + delta } : item
    )
    .filter((item) => item.quantity > 0);
}

export function getTrayTotalCount(tray: TrayItem[]): number {
  return tray.reduce((sum, item) => sum + item.quantity, 0);
}

export function searchRegionalHubs(
  hubs: RegionalHub[],
  query: string
): RegionalHub[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) {
    return hubs;
  }
  return hubs.filter(
    (hub) =>
      hub.city.toLowerCase().includes(trimmed) ||
      hub.postcodePrefix.toLowerCase().includes(trimmed) ||
      hub.region.toLowerCase().includes(trimmed) ||
      hub.services.some((s) => s.toLowerCase().includes(trimmed))
  );
}

export function validateContactForm(
  values: ContactFormValues
): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.city.trim()) {
    errors.city = 'Please enter a city or postcode in France.';
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
