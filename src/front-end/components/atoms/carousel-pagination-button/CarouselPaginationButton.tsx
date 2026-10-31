import type { ReactNode } from 'react';

import * as styles from './carouselPaginationButton.css.ts';

type CarouselPaginationButtonProps = {
  slideIndex: number;
  isActiveSlide: boolean;
  onSelectSlide: (slideIndex: number) => void;
};

export function CarouselPaginationButton({
  slideIndex,
  isActiveSlide,
  onSelectSlide,
}: CarouselPaginationButtonProps): ReactNode {
  const slideLabel = `Show slide ${slideIndex + 1}`;

  const handleClick = (): void => {
    onSelectSlide(slideIndex);
  };

  const carouselPaginationButton = (
    <button
      type="button"
      className={styles.paginationDot}
      aria-label={slideLabel}
      aria-current={isActiveSlide}
      onClick={handleClick}
    />
  );

  return carouselPaginationButton;
}
