import type { RefObject, UIEvent } from 'react';

export type UseNationalParksCarouselOptions = {
  slideCount: number;
};

export type UseNationalParksCarouselReturn = {
  viewportRef: RefObject<HTMLDivElement | null>;
  slidesContainerRef: RefObject<HTMLDivElement | null>;
  activeSlideIndex: number;
  scrollToSlide: (index: number) => void;
  handleScroll: (event: UIEvent<HTMLDivElement>) => void;
};
