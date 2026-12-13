import { Children, type ReactNode } from 'react';

import { CarouselSlideSelectors } from '../../molecules/carousel-slide-selectors/CarouselSlideSelectors.tsx';
import * as styles from './carousel.css.ts';
import type { CarouselProps } from './types/carouselTypes.ts';
import { useCarousel } from './use-carousel/useCarousel.ts';

export function Carousel({ label, children }: CarouselProps): ReactNode {
  const slides = Children.toArray(children);
  const slideCount = slides.length;

  const {
    carouselSlidesTrackRef,
    activeSlideIndex,
    handleSlideClick,
    handleSlideScroll,
  } = useCarousel();

  const carouselSlides = Children.map(slides, (slide, index) => (
    <div
      className={styles.slide}
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${slideCount}`}
    >
      {slide}
    </div>
  ));

  return (
    <section
      className={styles.carouselContainer}
      aria-label={label}
      aria-roledescription="carousel"
    >
      <div
        ref={carouselSlidesTrackRef}
        className={styles.carouselSlidesTrack}
        onScroll={handleSlideScroll}
      >
        {carouselSlides}
      </div>

      <CarouselSlideSelectors
        slideCount={slideCount}
        activeSlideIndex={activeSlideIndex}
        handleSlideClick={handleSlideClick}
      />
    </section>
  );
}
