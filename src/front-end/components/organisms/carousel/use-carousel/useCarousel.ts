import { useRef, useState } from 'react';

import { getActiveSlideIndex } from './getActiveSlideIndex.ts';
import type { UseCarouselReturn } from './types/useCarouselTypes.ts';

export const handleSlideClick = (
  carouselSlidesTrack: HTMLDivElement,
  clickedSlideIndex: number,
): void => {
  const slides = carouselSlidesTrack.children;

  const clickedSlide = slides[clickedSlideIndex];

  clickedSlide.scrollIntoView({ block: 'nearest', inline: 'start' });
};

export function useCarousel(): UseCarouselReturn {
  const carouselSlidesTrackRef = useRef<HTMLDivElement>(null);

  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);

  return {
    carouselSlidesTrackRef,
    activeSlideIndex,
    handleSlideClick: (clickedSlideIndex) =>
      handleSlideClick(carouselSlidesTrackRef.current!, clickedSlideIndex),
    handleSlideScroll: (event) =>
      setActiveSlideIndex(getActiveSlideIndex(event.currentTarget)),
  };
}
