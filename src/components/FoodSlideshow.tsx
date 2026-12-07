import React, { useCallback, useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { BRAND_THEMES, FOOD_SLIDES } from '../data/slideshowData';
import {
  formatSlideNumber,
  getNextSlideIndex,
  getPrevSlideIndex,
} from '../utils/slideshowLogic';

interface FoodSlideshowProps {
  onNavigate: (path: string) => void;
  onOpenTray?: () => void;
  autoPlayMs?: number;
}

export const FoodSlideshow: React.FC<FoodSlideshowProps> = ({
  onNavigate,
  onOpenTray,
  autoPlayMs = 5500,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHoveredOrFocused, setIsHoveredOrFocused] = useState(false);
  const [failedSlides, setFailedSlides] = useState<Record<string, boolean>>({});
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const totalSlides = FOOD_SLIDES.length;
  const activeSlide = FOOD_SLIDES[activeIndex] ?? FOOD_SLIDES[0];
  const theme = BRAND_THEMES[activeSlide.theme];

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => getNextSlideIndex(prev, totalSlides));
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => getPrevSlideIndex(prev, totalSlides));
  }, [totalSlides]);

  const goToSlide = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  useEffect(() => {
    if (isPaused || isHoveredOrFocused || prefersReducedMotion || totalSlides <= 1) {
      return;
    }
    const timer = window.setInterval(goToNext, autoPlayMs);
    return () => window.clearInterval(timer);
  }, [autoPlayMs, goToNext, isHoveredOrFocused, isPaused, prefersReducedMotion, totalSlides]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToPrev();
    }
  };

  // Strict WCAG AA contrast pairings using exclusively #DA291C, #FFC72C, #FFFFFF, #27251F
  const isLightCanvas = theme.key === 'white' || theme.key === 'yellow';
  const kickerColor =
    theme.key === 'black'
      ? '#FFC72C'
      : theme.key === 'red'
        ? '#FFFFFF'
        : theme.key === 'yellow'
          ? '#27251F'
          : '#DA291C';

  const subtitleColor = isLightCanvas ? 'rgba(39, 37, 31, 0.88)' : 'rgba(255, 255, 255, 0.9)';
  const dividerBorderColor = isLightCanvas
    ? 'rgba(39, 37, 31, 0.16)'
    : 'rgba(255, 255, 255, 0.2)';
  const controlSurfaceStyle: React.CSSProperties = {
    borderColor: isLightCanvas ? 'rgba(39, 37, 31, 0.28)' : 'rgba(255, 255, 255, 0.34)',
    color: theme.textHex,
    backgroundColor: isLightCanvas
      ? 'rgba(255, 255, 255, 0.28)'
      : 'rgba(39, 37, 31, 0.32)',
  };

  const progressTrackColor = isLightCanvas
    ? 'rgba(39, 37, 31, 0.14)'
    : 'rgba(255, 255, 255, 0.2)';
  const progressFillColor =
    theme.key === 'yellow' ? '#27251F' : theme.key === 'white' ? '#DA291C' : '#FFC72C';

  return (
    <section
      id="food-slideshow"
      aria-roledescription="carousel"
      aria-label="McDonald's Featured Meals Hero Slideshow"
      data-testid="food-slideshow"
      data-active-slide={activeSlide.id}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHoveredOrFocused(true)}
      onMouseLeave={() => setIsHoveredOrFocused(false)}
      onFocusCapture={() => setIsHoveredOrFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsHoveredOrFocused(false);
        }
      }}
      style={{
        backgroundColor: theme.backgroundHex,
        color: theme.textHex,
      }}
      className="relative w-full overflow-hidden border-b border-[#27251F]/10 transition-colors duration-500 ease-out focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#FFC72C]"
    >
      {/* Subtle Studio Spotlight Glow (only on cutout slides so high-key-white stays pure #FFFFFF) */}
      {activeSlide.presentation === 'cutout' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className="absolute -right-24 top-1/2 -translate-y-1/2 w-[560px] h-[560px] sm:w-[720px] sm:h-[720px] rounded-full transition-colors duration-500"
            style={{
              background:
                theme.key === 'black'
                  ? 'radial-gradient(circle, rgba(255,199,44,0.18) 0%, rgba(39,37,31,0) 70%)'
                  : theme.key === 'red'
                    ? 'radial-gradient(circle, rgba(255,199,44,0.22) 0%, rgba(218,41,28,0) 70%)'
                    : 'radial-gradient(circle, rgba(255,255,255,0.45) 0%, rgba(255,199,44,0) 70%)',
            }}
          />
        </div>
      )}

      {/* Main Widescreen Hero Slideshow Stage */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8 lg:pt-14 lg:pb-12">
        <div
          aria-live="polite"
          aria-atomic="true"
          className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-10 min-h-[480px] lg:min-h-[550px]"
        >
          {/* Left Column: Bold Commercial Typography & Hero CTAs */}
          <div className="lg:col-span-5 flex flex-col justify-center items-start order-2 lg:order-1">
            <div className="flex items-center gap-3 mb-4">
              <span
                className="font-display text-xs font-extrabold tracking-[0.2em] uppercase tabular-nums"
                style={{ color: kickerColor }}
              >
                {formatSlideNumber(activeIndex)} / {formatSlideNumber(totalSlides - 1)}
              </span>
              <span
                aria-hidden="true"
                className="h-3.5 w-px"
                style={{ backgroundColor: dividerBorderColor }}
              />
              <span
                className="text-xs font-bold tracking-[0.16em] uppercase"
                style={{ color: kickerColor }}
              >
                {activeSlide.categoryLabel}
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-black uppercase tracking-tight leading-[0.98] text-balance">
              {activeSlide.headline}
            </h1>

            {activeSlide.subtitle && (
              <p
                className="mt-5 text-base sm:text-lg leading-relaxed max-w-md font-medium"
                style={{ color: subtitleColor }}
              >
                {activeSlide.subtitle}
              </p>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate(activeSlide.ctaPath)}
                style={{
                  backgroundColor: theme.buttonBgHex,
                  color: theme.buttonTextHex,
                }}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-md text-xs sm:text-sm font-black tracking-[0.1em] uppercase whitespace-nowrap shrink-0 transition-transform duration-200 ease-out hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFC72C]"
              >
                <span>{activeSlide.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              {onOpenTray && (
                <button
                  type="button"
                  onClick={onOpenTray}
                  style={controlSurfaceStyle}
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-md border text-xs sm:text-sm font-bold tracking-[0.06em] uppercase whitespace-nowrap shrink-0 transition-opacity hover:opacity-85 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFC72C]"
                >
                  <span>Order Now</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Column: Large Full-Stage Authentic Product Photography */}
          <div className="lg:col-span-7 order-1 lg:order-2 relative flex items-center justify-center min-h-[290px] sm:min-h-[380px] lg:min-h-[500px]">
            {FOOD_SLIDES.map((slide, index) => {
              const isActive = index === activeIndex;
              const hasFailed = Boolean(failedSlides[slide.id]);

              return (
                <div
                  key={slide.id}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ease-out ${
                    isActive
                      ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto z-10'
                      : 'opacity-0 scale-95 translate-y-2 pointer-events-none z-0'
                  }`}
                >
                  {!hasFailed ? (
                    slide.presentation === 'full-bleed-dark' ? (
                      <div className="relative w-full h-full min-h-[280px] sm:min-h-[360px] lg:min-h-[480px] rounded-xl overflow-hidden flex items-center justify-center">
                        <img
                          src={slide.imageUrl}
                          alt={slide.imageAlt}
                          referrerPolicy="no-referrer"
                          loading={index <= 1 || isActive ? 'eager' : 'lazy'}
                          onError={() =>
                            setFailedSlides((prev) => ({ ...prev, [slide.id]: true }))
                          }
                          className="w-full h-full object-cover object-center select-none"
                        />
                        {/* Edge feathers blend dark studio shot seamlessly into #27251F */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0"
                          style={{
                            background:
                              'radial-gradient(ellipse at center, rgba(39,37,31,0) 48%, rgba(39,37,31,0.92) 96%), linear-gradient(to right, rgba(39,37,31,0.95) 0%, rgba(39,37,31,0) 24%, rgba(39,37,31,0) 76%, rgba(39,37,31,0.95) 100%)',
                          }}
                        />
                      </div>
                    ) : slide.presentation === 'high-key-white' ? (
                      <div className="relative w-full h-full flex items-center justify-center p-2 sm:p-4">
                        <img
                          src={slide.imageUrl}
                          alt={slide.imageAlt}
                          referrerPolicy="no-referrer"
                          loading={index <= 1 || isActive ? 'eager' : 'lazy'}
                          onError={() =>
                            setFailedSlides((prev) => ({ ...prev, [slide.id]: true }))
                          }
                          className="relative z-10 w-auto max-h-[300px] sm:max-h-[400px] lg:max-h-[490px] max-w-[94%] object-contain select-none"
                        />
                      </div>
                    ) : (
                      <div className="relative w-full h-full flex items-center justify-center p-2 sm:p-6">
                        <div
                          aria-hidden="true"
                          className="absolute bottom-6 sm:bottom-8 w-3/5 h-10 rounded-full blur-2xl pointer-events-none"
                          style={{
                            backgroundColor:
                              theme.key === 'black'
                                ? 'rgba(255, 199, 44, 0.2)'
                                : 'rgba(39, 37, 31, 0.28)',
                          }}
                        />
                        <img
                          src={slide.imageUrl}
                          alt={slide.imageAlt}
                          referrerPolicy="no-referrer"
                          loading={index <= 1 || isActive ? 'eager' : 'lazy'}
                          onError={() =>
                            setFailedSlides((prev) => ({ ...prev, [slide.id]: true }))
                          }
                          className="relative z-10 w-auto max-h-[300px] sm:max-h-[400px] lg:max-h-[490px] max-w-[92%] object-contain select-none drop-shadow-[0_24px_36px_rgba(39,37,31,0.34)]"
                        />
                      </div>
                    )
                  ) : (
                    <div
                      className="w-full max-w-lg aspect-[4/3] rounded-lg border flex flex-col items-center justify-center p-8 text-center"
                      style={{ borderColor: dividerBorderColor }}
                    >
                      <p
                        className="text-xs font-bold uppercase tracking-widest mb-2"
                        style={{ color: kickerColor }}
                      >
                        {slide.categoryLabel}
                      </p>
                      <p className="font-display text-3xl font-black uppercase">
                        {slide.productLabel}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Editorial Control & Slide Selector Bar */}
      <div
        className="relative z-10 border-t"
        style={{ borderColor: dividerBorderColor }}
      >
        {/* Full-width slide progress indicator */}
        <div
          className="w-full h-1"
          style={{ backgroundColor: progressTrackColor }}
          aria-hidden="true"
        >
          <div
            className="h-full transition-all duration-300 ease-out"
            style={{
              width: `${((activeIndex + 1) / totalSlides) * 100}%`,
              backgroundColor: progressFillColor,
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
          {/* Prev / Play-Pause / Next Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Previous slide"
              style={controlSurfaceStyle}
              className="inline-flex items-center justify-center w-11 h-11 rounded-md border transition-opacity hover:opacity-80 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC72C]"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={goToNext}
              aria-label="Next slide"
              style={controlSurfaceStyle}
              className="inline-flex items-center justify-center w-11 h-11 rounded-md border transition-opacity hover:opacity-80 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC72C]"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
              aria-pressed={isPaused}
              style={controlSurfaceStyle}
              className="inline-flex items-center gap-2 h-11 px-3.5 rounded-md border text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-opacity hover:opacity-80 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC72C]"
            >
              {isPaused ? (
                <>
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>
          </div>

          {/* Desktop 10-Slide Named Tablist (fits cleanly in one unclipped row) */}
          <div
            role="tablist"
            aria-label="Select food slide"
            className="hidden lg:flex items-center justify-end gap-1 min-w-0"
          >
            {FOOD_SLIDES.map((slide, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`Slide ${index + 1}: ${slide.productLabel}`}
                  onClick={() => goToSlide(index)}
                  style={
                    isSelected
                      ? {
                          backgroundColor: theme.buttonBgHex,
                          color: theme.buttonTextHex,
                        }
                      : {
                          color: theme.textHex,
                        }
                  }
                  className={`px-2.5 py-2 rounded-md text-xs font-bold whitespace-nowrap shrink-0 transition-opacity cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC72C] ${
                    isSelected ? 'opacity-100' : 'opacity-75 hover:opacity-100'
                  }`}
                >
                  {slide.shortTabLabel}
                </button>
              );
            })}
          </div>

          {/* Mobile/Tablet Compact Slide Indicator (zero horizontal clipping on 390px) */}
          <div className="flex lg:hidden items-center gap-3 min-w-0">
            <span className="text-xs font-bold whitespace-nowrap truncate">
              <span className="tabular-nums">{formatSlideNumber(activeIndex)}</span>
              <span className="opacity-60 mx-1">/</span>
              <span className="tabular-nums opacity-75">
                {formatSlideNumber(totalSlides - 1)}
              </span>
              <span className="mx-1.5 opacity-50">·</span>
              <span>{activeSlide.shortTabLabel}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
