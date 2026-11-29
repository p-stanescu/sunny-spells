import type { ReactNode } from 'react';

import * as selectorStyles from './carouselSlideSelector.css.ts';
import * as styles from './carouselSlideSelectors.css.ts';

type CarouselSlideSelectorsProps = {
  slideCount: number;
  activeSlideIndex: number;
  onSelectSlide: (slideIndex: number) => void;
};

export function CarouselSlideSelectors({
  slideCount,
  activeSlideIndex,
  onSelectSlide,
}: CarouselSlideSelectorsProps): ReactNode {
  const slideSelectorButtons = Array.from(
    { length: slideCount },
    (_, slideIndex) => (
      <button
        key={slideIndex}
        type="button"
        className={selectorStyles.slideSelector}
        aria-label={`Show slide ${slideIndex + 1}`}
        aria-current={slideIndex === activeSlideIndex}
        onClick={() => onSelectSlide(slideIndex)}
      />
    ),
  );

  return (
    <div className={styles.slideSelectors} aria-label="Choose carousel slide">
      {slideSelectorButtons}
    </div>
  );
}
