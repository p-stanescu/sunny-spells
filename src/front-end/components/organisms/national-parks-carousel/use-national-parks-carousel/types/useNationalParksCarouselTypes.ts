import type { RefObject, UIEvent } from 'react';

export type UseNationalParksCarouselReturn = {
  viewportRef: RefObject<HTMLDivElement | null>;
  activeSlideIndex: number;
  handleSlideSelection: (clickedSlideIndex: number) => void;
  handleScroll: (event: UIEvent<HTMLDivElement>) => void;
};
