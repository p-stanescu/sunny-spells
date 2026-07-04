import { Children, type ReactNode } from 'react';

import * as styles from './homePageCarousel.css.ts';

type HomePageCarouselProps = {
  children: ReactNode;
  ariaLabel: string;
};

export function HomePageCarousel({
  children,
  ariaLabel,
}: HomePageCarouselProps) {
  const slides = Children.toArray(children);

  if (slides.length === 0) {
    return null;
  }

  return (
    <section
      className={styles.carousel}
      aria-label={ariaLabel}
      aria-roledescription="carousel"
    >
      <div className={styles.viewport}>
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
    </section>
  );
}
