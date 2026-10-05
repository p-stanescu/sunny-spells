import type { RefObject, UIEvent } from 'react';

export type UseNationalParksCarouselReturn = {
  viewportRef: RefObject<HTMLDivElement | null>;
  slidesContainerRef: RefObject<HTMLDivElement | null>;
  activeSlideIndex: number;
  handleSlideDotClick: (clickedSlideIndex: number) => void;
  handleScroll: (event: UIEvent<HTMLDivElement>) => void;
};
