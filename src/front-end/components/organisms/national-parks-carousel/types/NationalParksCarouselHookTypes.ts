import type { RefObject, UIEvent } from 'react';

export type UseNationalParksCarouselReturn = {
  slidesContainerRef: RefObject<HTMLDivElement | null>;
  activeSlideIndex: number;
  handleSlideDotClick: (clickedSlideIndex: number) => void;
  handleScroll: (event: UIEvent<HTMLDivElement>) => void;
};
