import type { RefObject, UIEvent } from 'react';

export type UseHomePageCarouselOptions = {
  slideCount: number;
};

export type UseHomePageCarouselReturn = {
  viewportRef: RefObject<HTMLDivElement | null>;
  activeSlideIndex: number;
  scrollToSlide: (index: number) => void;
  handleScroll: (event: UIEvent<HTMLDivElement>) => void;
};
