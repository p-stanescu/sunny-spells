import { Children, type ReactNode } from 'react';

import * as styles from './nationalParksCarousel.css.ts';
import { useNationalParksCarousel } from './useNationalParksCarousel.ts';

type NationalParksCarouselProps = {
  children: ReactNode;
  ariaLabel: string;
};

export function NationalParksCarousel({
  children,
  ariaLabel,
}: NationalParksCarouselProps): ReactNode {
  const slides = Children.toArray(children);

  const slideCount = slides.length;

  if (slideCount > 3) {
    throw new Error('NationalParksCarousel supports at most three slides');
  }

  const {
    viewportRef,
    slidesContainerRef,
    activeSlideIndex,
    scrollToSlide,
    handleScroll,
  } = useNationalParksCarousel({ slideCount });

  if (slideCount === 0) {
    return null;
  }

  return (
    <section
      className={styles.carousel}
      aria-label={ariaLabel}
      aria-roledescription="carousel"
    >
      <div
        ref={viewportRef}
        className={styles.viewport}
        onScroll={handleScroll}
      >
        <div ref={slidesContainerRef} className={styles.slidesContainer}>
          {slides.map((slide, index) => (
            <div
              key={index}
              className={styles.slide}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slideCount}`}
            >
              {slide}
            </div>
          ))}
        </div>
      </div>

      <div className={styles.cardEdgeShadow} aria-hidden="true" />

      <div className={styles.pagination} aria-label="Choose carousel slide">
        {slides.map((_, index) => {
          const isActiveSlide = index === activeSlideIndex;

          let dotClassName = styles.paginationDot;

          let ariaCurrent: 'true' | undefined;

          if (isActiveSlide) {
            dotClassName += ` ${styles.activePaginationDot}`;
            ariaCurrent = 'true';
          }

          return (
            <button
              key={index}
              type="button"
              className={dotClassName}
              aria-label={`Show slide ${index + 1}`}
              aria-current={ariaCurrent}
              onClick={() => scrollToSlide(index)}
            />
          );
        })}
      </div>
    </section>
  );
}
