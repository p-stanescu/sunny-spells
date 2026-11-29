import type { RefObject, UIEvent } from 'react';

export type UseNationalParksCarouselReturn = {
  viewportRef: RefObject<HTMLDivElement | null>;
  activeSlideIndex: number;
  handleSlideClick: (clickedSlideIndex: number) => void;
  handleSlideScroll: (event: UIEvent<HTMLDivElement>) => void;
};
