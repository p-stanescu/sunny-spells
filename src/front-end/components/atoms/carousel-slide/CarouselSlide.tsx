import type { ReactNode } from 'react';

import * as styles from './carouselSlide.css.ts';

type CarouselSlideProps = {
  children: ReactNode;
  slideIndex: number;
  slideCount: number;
};

export function CarouselSlide({
  children,
  slideIndex,
  slideCount,
}: CarouselSlideProps): ReactNode {
  const slideLabel = `${slideIndex + 1} of ${slideCount}`;

  const carouselSlide = (
    <div
      className={styles.slide}
      role="group"
      aria-roledescription="slide"
      aria-label={slideLabel}
    >
      {children}
    </div>
  );

  return carouselSlide;
}
