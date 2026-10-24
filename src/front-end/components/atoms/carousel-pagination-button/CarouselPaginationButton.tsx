import type { ReactNode } from 'react';

type CarouselPaginationButtonProps = {
  className: string;
  slideIndex: number;
  isActiveSlide: boolean;
  onSelectSlide: (slideIndex: number) => void;
};

export function CarouselPaginationButton({
  className,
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
      className={className}
      aria-label={slideLabel}
      aria-current={isActiveSlide}
      onClick={handleClick}
    />
  );

  return carouselPaginationButton;
}
