import type { ReactNode } from 'react';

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
        className={styles.slideSelector}
        aria-label={`Show slide ${slideIndex + 1}`}
        aria-current={slideIndex === activeSlideIndex}
        onClick={() => onSelectSlide(slideIndex)}
      />
    ),
  );

  return (
    <div
      className={styles.slideSelectorContainer}
      aria-label="Choose carousel slide"
    >
      {slideSelectorButtons}
    </div>
  );
}
