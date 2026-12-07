import type { FoodSlide } from '../data/slideshowData';

export const SLIDESHOW_AUTOPLAY_MS = 1500;

export const ALLOWED_BRAND_HEX_COLORS = new Set([
  '#DA291C',
  '#FFC72C',
  '#FFFFFF',
  '#27251F',
]);

export function clampSlideIndex(index: number, totalSlides: number): number {
  if (totalSlides <= 0) return 0;
  const mod = index % totalSlides;
  return mod < 0 ? mod + totalSlides : mod;
}

export function getNextSlideIndex(currentIndex: number, totalSlides: number): number {
  return clampSlideIndex(currentIndex + 1, totalSlides);
}

export function getPrevSlideIndex(currentIndex: number, totalSlides: number): number {
  return clampSlideIndex(currentIndex - 1, totalSlides);
}

export function formatSlideNumber(index: number): string {
  return String(index + 1).padStart(2, '0');
}

export function isOfficialProductPhotoUrl(url: string): boolean {
  return (
    url.startsWith('https://s7d1.scene7.com/is/image/mcdonalds/') ||
    url.startsWith('https://eu-images.contentstack.com/v3/assets/blt5004e64d3579c43f/') ||
    url.startsWith('https://media.mcdonalds.fr/') ||
    url.startsWith('/src/assets/images/')
  );
}

export function validateSlideshowCatalog(slides: FoodSlide[]): boolean {
  if (slides.length < 7) return false;
  return slides.every(
    (slide) =>
      slide.headline.trim().length > 0 &&
      slide.ctaLabel.trim().length > 0 &&
      slide.ctaPath.startsWith('/') &&
      isOfficialProductPhotoUrl(slide.imageUrl)
  );
}
