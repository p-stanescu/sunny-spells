import type { ReactNode } from 'react';

import * as styles from './carouselSlideSelectors.css.ts';
import type { CarouselSlideSelectorsProps } from './types/carouselSlideSelectorsTypes.ts';

export function CarouselSlideSelectors({
  slideCount,
  activeSlideIndex,
  handleSlideClick,
}: CarouselSlideSelectorsProps): ReactNode {
  const slideSelectorButtons = Array.from(
    { length: slideCount },
    (_, slideIndex) => {
      const isActive = slideIndex === activeSlideIndex;

      return (
        <button
          key={slideIndex}
          type="button"
          className={isActive ? styles.activeDot : styles.dot}
          aria-label={`Show slide ${slideIndex + 1}`}
          aria-current={isActive}
          onClick={() => handleSlideClick(slideIndex)}
        />
      );
    },
  );

  return (
    <div className={styles.controls} aria-label="Choose carousel slide">
      {slideSelectorButtons}
    </div>
  );
}
