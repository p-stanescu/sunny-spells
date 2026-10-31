import type { ReactNode } from 'react';

import { CarouselPaginationButton } from '../../atoms/carousel-pagination-button/CarouselPaginationButton.tsx';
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

      const paginationButton = (
        <CarouselPaginationButton
          key={slideIndex}
          slideIndex={slideIndex}
          isActiveSlide={isActiveSlide}
          onSelectSlide={onSelectSlide}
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
