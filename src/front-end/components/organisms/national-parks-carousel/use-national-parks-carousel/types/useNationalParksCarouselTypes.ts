import type { RefObject, UIEvent } from 'react';

export type UseNationalParksCarouselReturn = {
  viewportRef: RefObject<HTMLDivElement | null>;
  activeSlideIndex: number;
  handleSlideClick: (clickedSlideIndex: number) => void;
  handleScroll: (event: UIEvent<HTMLDivElement>) => void;
};
