import type { ReactNode } from 'react';

import type { NationalParksCarouselProps } from './types/nationalParksCarouselTypes.ts';

import { CarouselSlide } from '../../atoms/carousel-slide/CarouselSlide.tsx';
import { CarouselSlideSelectors } from '../../molecules/carousel-slide-selectors/CarouselSlideSelectors.tsx';
import * as styles from './nationalParksCarousel.css.ts';
import { useNationalParksCarousel } from './useNationalParksCarousel.ts';

export function NationalParksCarousel({
  className,
  children: slides,
  ariaLabel,
}: NationalParksCarouselProps): ReactNode {
  const slideCount = slides.length;

  if (slideCount > 3) {
    throw new Error('NationalParksCarousel supports at most three slides');
  }

  const { viewportRef, activeSlideIndex, handleSlideSelection, handleScroll } =
    useNationalParksCarousel();

  if (slideCount === 0) {
    return null;
  }

  return (
    <section
      className={`${styles.carouselContainer} ${className}`}
      aria-label={ariaLabel}
      aria-roledescription="carousel"
    >
      <div
        ref={viewportRef}
        className={styles.viewport}
        onScroll={handleScroll}
      >
        {slides.map((slide, index) => (
          <CarouselSlide key={index} slideIndex={index} slideCount={slideCount}>
            {slide}
          </CarouselSlide>
        ))}
      </div>

      <div className={styles.cardEdgeShadow} aria-hidden="true" />

      <CarouselSlideSelectors
        slideCount={slideCount}
        activeSlideIndex={activeSlideIndex}
        onSelectSlide={handleSlideSelection}
      />
    </section>
  );
}
