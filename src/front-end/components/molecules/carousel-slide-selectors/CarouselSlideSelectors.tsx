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
  const slideSelectors = Array.from({ length: slideCount }, (_, slideIndex) => {
    const isActiveSlide = slideIndex === activeSlideIndex;
    const slideLabel = `Show slide ${slideIndex + 1}`;

    const handleClick = (): void => {
      onSelectSlide(slideIndex);
    };

    const slideSelector = (
      <button
        key={slideIndex}
        type="button"
        className={selectorStyles.slideSelector}
        aria-label={slideLabel}
        aria-current={isActiveSlide}
        onClick={handleClick}
      />
    );

    return slideSelector;
  });

  const carouselSlideSelectors = (
    <div className={styles.slideSelectors} aria-label="Choose carousel slide">
      {slideSelectors}
    </div>
  );

  return carouselSlideSelectors;
}
