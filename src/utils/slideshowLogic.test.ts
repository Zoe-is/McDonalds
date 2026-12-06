import test from 'node:test';
import assert from 'node:assert/strict';
import { BRAND_THEMES, FOOD_SLIDES } from '../data/slideshowData';
import {
  ALLOWED_BRAND_HEX_COLORS,
  clampSlideIndex,
  formatSlideNumber,
  getNextSlideIndex,
  getPrevSlideIndex,
  isOfficialProductPhotoUrl,
  validateSlideshowCatalog,
} from './slideshowLogic';

test('slideshow contains at least 7 slides with required Slide 1 and Slide 2 copy', () => {
  assert.ok(FOOD_SLIDES.length >= 7, 'Must have at least 7 slides');
  assert.equal(validateSlideshowCatalog(FOOD_SLIDES), true);

  const slide1 = FOOD_SLIDES[0];
  assert.equal(slide1.id, 'big-mac');
  assert.equal(slide1.headline, 'THE TASTE YOU LOVE.');
  assert.equal(slide1.subtitle, 'Discover the iconic Big Mac.');
  assert.equal(slide1.ctaLabel, 'EXPLORE MENU');

  const slide2 = FOOD_SLIDES[1];
  assert.equal(slide2.id, 'french-fries');
  assert.equal(slide2.headline, 'GOLDEN. CRISPY. ICONIC.');
  assert.equal(slide2.ctaLabel, 'DISCOVER MORE');
});

test('all slideshow images use verified official McDonald’s product CDN URLs', () => {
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
  assert.equal(getNextSlideIndex(0, 10), 1);
  assert.equal(getNextSlideIndex(9, 10), 0);
  assert.equal(getPrevSlideIndex(0, 10), 9);
  assert.equal(getPrevSlideIndex(5, 10), 4);
  assert.equal(clampSlideIndex(-1, 7), 6);
  assert.equal(formatSlideNumber(0), '01');
  assert.equal(formatSlideNumber(9), '10');
});
