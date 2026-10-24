import type { ReactNode } from 'react';

type CarouselSlideProps = {
  children: ReactNode;
  className: string;
  slideIndex: number;
  slideCount: number;
};

export function CarouselSlide({
  children,
  className,
  slideIndex,
  slideCount,
}: CarouselSlideProps): ReactNode {
  const slideLabel = `${slideIndex + 1} of ${slideCount}`;

  const carouselSlide = (
    <div
      className={className}
      role="group"
      aria-roledescription="slide"
      aria-label={slideLabel}
    >
      {children}
    </div>
  );

  return carouselSlide;
}
