import test from 'node:test';
import assert from 'node:assert/strict';
import { MENU_PRODUCTS, MENU_CATEGORIES } from '../data/menuData';
import { REGIONAL_HUBS } from '../data/brandData';
import {
  filterAndSortProducts,
  getRelatedProducts,
  addItemToTray,
  updateTrayItemQuantity,
  getTrayTotalCount,
  searchRegionalHubs,
  validateContactForm,
  parseRoute,
} from './menuLogic';
import { isOfficialProductPhotoUrl } from './slideshowLogic';

test('menu data covers all 12 required categories with products', () => {
  assert.equal(MENU_CATEGORIES.length, 12);
  for (const cat of MENU_CATEGORIES) {
    const matches = filterAndSortProducts(MENU_PRODUCTS, {
      category: cat,
      query: '',
      sortBy: 'featured',
      dietaryFilter: 'all',
    });
    assert.ok(matches.length > 0, `Category ${cat} should contain at least 1 product`);
  }
});

test('filterAndSortProducts filters by query, category, and dietary flags', () => {
  const bigMacResults = filterAndSortProducts(MENU_PRODUCTS, {
    category: 'All',
    query: 'Big Mac',
    sortBy: 'featured',
    dietaryFilter: 'all',
  });
  assert.equal(bigMacResults.length, 1);
  assert.equal(bigMacResults[0].id, 'big-mac');

  const vegResults = filterAndSortProducts(MENU_PRODUCTS, {
    category: 'Vegetarian',
    query: '',
    sortBy: 'alpha-asc',
    dietaryFilter: 'vegetarian',
  });
  assert.ok(vegResults.some((item) => item.id === 'veggie-mcplant-nuggets'));
  assert.ok(vegResults.every((item) => item.isVegetarian === true));

  const limitedResults = filterAndSortProducts(MENU_PRODUCTS, {
    category: 'All',
    query: '',
    sortBy: 'featured',
    dietaryFilter: 'limited',
  });
  assert.ok(limitedResults.length >= 3);
  assert.ok(limitedResults.every((item) => item.isLimitedTime === true));
});

test('getRelatedProducts returns up to limit items excluding source product', () => {
  const bigMac = MENU_PRODUCTS.find((p) => p.id === 'big-mac')!;
  const related = getRelatedProducts(bigMac, MENU_PRODUCTS, 4);
  assert.equal(related.length, 4);
  assert.ok(related.every((p) => p.id !== 'big-mac'));
});

test('order tray state adds, increments, decrements, and removes items accurately', () => {
  const bigMac = MENU_PRODUCTS.find((p) => p.id === 'big-mac')!;
  let tray = addItemToTray([], bigMac, 'Menu Best Of');
  tray = addItemToTray(tray, bigMac, 'Menu Best Of');
  tray = addItemToTray(tray, bigMac, 'Sandwich Only');

  assert.equal(tray.length, 2);
  assert.equal(getTrayTotalCount(tray), 3);

  tray = updateTrayItemQuantity(tray, 'big-mac::Sandwich Only', -1);
  assert.equal(tray.length, 1);
  assert.equal(getTrayTotalCount(tray), 2);
});

test('searchRegionalHubs matches city names, postcodes, and regions', () => {
  const paris = searchRegionalHubs(REGIONAL_HUBS, '75001');
  assert.equal(paris.length, 1);
  assert.equal(paris[0].id, 'paris');

  const strasbourg = searchRegionalHubs(REGIONAL_HUBS, 'strasbourg');
  assert.equal(strasbourg.length, 1);
  assert.equal(strasbourg[0].id, 'strasbourg');
});

test('validateContactForm catches invalid fields and accepts valid input', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'invalid-email',
    city: '',
    topic: 'General Question',
    message: 'Too short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.city);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Camille Laurent',
    email: 'camille@example.fr',
    city: 'Lyon 69001',
    topic: 'Allergen Inquiry',
    message: 'Could you confirm allergen preparation steps for Veggie McPlant Nuggets?',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('parseRoute resolves valid routes, categories, products, and 404s', () => {
  assert.deepEqual(parseRoute('/'), { route: 'home' });
  assert.deepEqual(parseRoute('/menu/'), {
    route: 'menu',
    category: 'All',
    hasExplicitCategory: false,
  });
  assert.deepEqual(parseRoute('/menu', '?category=Sides%20%26%20Fries'), {
    route: 'menu',
    category: 'Sides & Fries',
    hasExplicitCategory: true,
  });
  assert.deepEqual(parseRoute('/menu/big-mac'), {
    route: 'product',
    productId: 'big-mac',
  });
  assert.deepEqual(parseRoute('/breakfast'), { route: 'breakfast' });
  assert.deepEqual(parseRoute('/offers'), { route: 'offers' });
  assert.deepEqual(parseRoute('/about'), { route: 'about' });
  assert.deepEqual(parseRoute('/contact'), { route: 'contact' });

  assert.equal(parseRoute('/nonexistent').route, 'not-found');
  assert.equal(parseRoute('/menu/not-a-real-burger').route, 'not-found');
  assert.equal(parseRoute('/menu/big-mac/extra').route, 'not-found');
});

test('every menu product has an authentic verified McDonald’s photograph', () => {
  assert.equal(MENU_PRODUCTS.length, 63);
  for (const product of MENU_PRODUCTS) {
    assert.ok(
      typeof product.photoAsset === 'string' && product.photoAsset.length > 0,
      `Product ${product.id} must have a photoAsset`
    );
    assert.ok(
      isOfficialProductPhotoUrl(product.photoAsset),
      `Product ${product.id} must use a verified official McDonald's CDN URL`
    );
    assert.ok(
      !product.photoAsset.includes('17964089'),
      `Product ${product.id} must never reference generated jpg assets`
    );
  }
});
