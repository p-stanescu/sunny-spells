import type { RefObject, UIEvent } from 'react';

export type UseCarouselReturn = {
  viewportRef: RefObject<HTMLDivElement | null>;
  activeSlideIndex: number;
  handleSlideClick: (clickedSlideIndex: number) => void;
  handleSlideScroll: (event: UIEvent<HTMLDivElement>) => void;
};
