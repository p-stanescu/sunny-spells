import type { ReactNode } from 'react';

import { CarouselPaginationButton } from '../../atoms/carousel-pagination-button/CarouselPaginationButton.tsx';
import * as buttonStyles from './carouselPaginationButton.css.ts';

type CarouselPaginationProps = {
  className: string;
  slideCount: number;
  activeSlideIndex: number;
  onSelectSlide: (slideIndex: number) => void;
};

export function CarouselPagination({
  className,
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
          className={buttonStyles.paginationDot}
          slideIndex={slideIndex}
          isActiveSlide={isActiveSlide}
          onSelectSlide={onSelectSlide}
        />
      );

      return paginationButton;
    },
  );

  const carouselPagination = (
    <div className={className} aria-label="Choose carousel slide">
      {paginationButtons}
    </div>
  );

  return carouselPagination;
}
