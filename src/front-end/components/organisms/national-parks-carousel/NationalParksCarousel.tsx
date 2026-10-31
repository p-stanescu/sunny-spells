import { Children, type ReactNode } from 'react';

import { CarouselSlide } from '../../atoms/carousel-slide/CarouselSlide.tsx';
import { CarouselPagination } from '../../molecules/carousel-pagination/CarouselPagination.tsx';
import * as slideStyles from './carouselSlide.css.ts';
import * as styles from './nationalParksCarousel.css.ts';
import { useNationalParksCarousel } from './useNationalParksCarousel.ts';

type NationalParksCarouselProps = {
  className: string;
  children: ReactNode;
  ariaLabel: string;
};

export function NationalParksCarousel({
  className,
  children,
  ariaLabel,
}: NationalParksCarouselProps): ReactNode {
  const slides = Children.toArray(children);

  const slideCount = slides.length;

  if (slideCount > 3) {
    throw new Error('NationalParksCarousel supports at most three slides');
  }

  const { viewportRef, activeSlideIndex, handleSlideDotClick, handleScroll } =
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
          <CarouselSlide
            key={index}
            className={slideStyles.slide}
            slideIndex={index}
            slideCount={slideCount}
          >
            {slide}
          </CarouselSlide>
        ))}
      </div>

      <div className={styles.cardEdgeShadow} aria-hidden="true" />

      <CarouselPagination
        className={styles.pagination}
        slideCount={slideCount}
        activeSlideIndex={activeSlideIndex}
        onSelectSlide={handleSlideDotClick}
      />
    </section>
  );
}
