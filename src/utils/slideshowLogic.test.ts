import test from 'node:test';
import assert from 'node:assert/strict';
import { BRAND_THEMES, FOOD_SLIDES } from '../data/slideshowData';
import {
  ALLOWED_BRAND_HEX_COLORS,
  SLIDESHOW_AUTOPLAY_MS,
  clampSlideIndex,
  formatSlideNumber,
  getNextSlideIndex,
  getPrevSlideIndex,
  isOfficialProductPhotoUrl,
  validateSlideshowCatalog,
} from './slideshowLogic';

test('slideshow autoplay interval is set to 1.5 seconds (1500ms)', () => {
  assert.equal(SLIDESHOW_AUTOPLAY_MS, 1500);
});

test('hero meal slideshow contains at least 7 distinct meals with valid CTAs and copy', () => {
  assert.ok(FOOD_SLIDES.length >= 7, 'Must have at least 7 meal slides');
  assert.equal(validateSlideshowCatalog(FOOD_SLIDES), true);

  const slide1 = FOOD_SLIDES[0];
  assert.equal(slide1.id, 'big-mac-meal');
  assert.equal(slide1.productLabel, 'Big Mac Meal');
  assert.equal(slide1.ctaPath, '/menu/big-mac');

  const ids = new Set(FOOD_SLIDES.map((s) => s.id));
  assert.equal(ids.size, FOOD_SLIDES.length, 'Every meal slide ID must be unique');
});

test('all slideshow images use verified official McDonald’s CDN URLs', () => {
  for (const slide of FOOD_SLIDES) {
    assert.ok(
      isOfficialProductPhotoUrl(slide.imageUrl),
      `Slide ${slide.id} must use an official McDonald's product photo URL`
    );
  }
});

test('slideshow themes strictly adhere to the 4 official McDonald’s brand colors', () => {
  for (const theme of Object.values(BRAND_THEMES)) {
    assert.ok(ALLOWED_BRAND_HEX_COLORS.has(theme.backgroundHex));
    assert.ok(ALLOWED_BRAND_HEX_COLORS.has(theme.textHex));
    assert.ok(ALLOWED_BRAND_HEX_COLORS.has(theme.kickerHex));
    assert.ok(ALLOWED_BRAND_HEX_COLORS.has(theme.buttonBgHex));
    assert.ok(ALLOWED_BRAND_HEX_COLORS.has(theme.buttonTextHex));
    assert.ok(ALLOWED_BRAND_HEX_COLORS.has(theme.accentGlowHex));
  }
});

test('slide index wrapping handles forward, backward, and negative indices cleanly', () => {
  assert.equal(getNextSlideIndex(0, 8), 1);
  assert.equal(getNextSlideIndex(7, 8), 0);
  assert.equal(getPrevSlideIndex(0, 8), 7);
  assert.equal(getPrevSlideIndex(4, 8), 3);
  assert.equal(clampSlideIndex(-1, 8), 7);
  assert.equal(formatSlideNumber(0), '01');
  assert.equal(formatSlideNumber(7), '08');
});
