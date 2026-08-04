import { Children, type ReactNode } from 'react';

import * as styles from './homePageCarousel.css.ts';
import { useHomePageCarousel } from './useHomePageCarousel.ts';

type HomePageCarouselProps = {
  children: ReactNode;
  ariaLabel: string;
};

export function HomePageCarousel({
  children,
  ariaLabel,
}: HomePageCarouselProps): ReactNode {
  const slides = Children.toArray(children);

  const { viewportRef, activeSlideIndex, scrollToSlide, handleScroll } =
    useHomePageCarousel({
      slideCount: slides.length,
    });

  if (slides.length === 0) {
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
        <div className={styles.track}>
          {slides.map((slide, index) => (
            <div
              key={index}
              className={styles.slide}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slides.length}`}
            >
              {slide}
            </div>
          ))}
        </div>
      </div>

      <div
        className={[styles.edgeShadow, styles.leftEdgeShadow].join(' ')}
        aria-hidden="true"
      />
      <div
        className={[styles.edgeShadow, styles.rightEdgeShadow].join(' ')}
        aria-hidden="true"
      />

      <div className={styles.pagination} aria-label="Choose carousel slide">
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            className={[
              styles.paginationDot,
              index === activeSlideIndex
                ? styles.activePaginationDot
                : undefined,
            ]
              .filter(Boolean)
              .join(' ')}
            aria-label={`Show slide ${index + 1}`}
            aria-current={index === activeSlideIndex ? 'true' : undefined}
            onClick={scrollToSlide.bind(null, index)}
          />
        ))}
      </div>
    </section>
  );
}
