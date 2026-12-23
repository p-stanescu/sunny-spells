import type { RefObject, UIEvent } from 'react';

export type UseCarouselReturn = {
  carouselTrackRef: RefObject<HTMLDivElement | null>;
  activeSlideIndex: number;
  handleSlideClick: (clickedSlideIndex: number) => void;
  handleSlideScroll: (event: UIEvent<HTMLDivElement>) => void;
};
