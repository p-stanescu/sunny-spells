import type { ReactNode } from 'react';

import * as buttonStyles from './carouselPaginationButton.css.ts';
import * as styles from './carouselPagination.css.ts';

type CarouselPaginationProps = {
  slideCount: number;
  activeSlideIndex: number;
  onSelectSlide: (slideIndex: number) => void;
};

export function CarouselPagination({
  slideCount,
  activeSlideIndex,
  onSelectSlide,
}: CarouselPaginationProps): ReactNode {
  const paginationButtons = Array.from(
    { length: slideCount },
    (_, slideIndex) => {
      const isActiveSlide = slideIndex === activeSlideIndex;
      const slideLabel = `Show slide ${slideIndex + 1}`;

      const handleClick = (): void => {
        onSelectSlide(slideIndex);
      };

      const paginationButton = (
        <button
          key={slideIndex}
          type="button"
          className={buttonStyles.paginationDot}
          aria-label={slideLabel}
          aria-current={isActiveSlide}
          onClick={handleClick}
        />
      );

      return paginationButton;
    },
  );

  const carouselPagination = (
    <div className={styles.pagination} aria-label="Choose carousel slide">
      {paginationButtons}
    </div>
  );

  return carouselPagination;
}
