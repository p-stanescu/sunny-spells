import { useRef, useState } from 'react';

import { getActiveSlideIndex } from './getActiveSlideIndex.ts';
import type { UseCarouselReturn } from './types/useCarouselTypes.ts';

export const handleSlideClick = (
  viewport: HTMLDivElement,
  clickedSlideIndex: number,
): void => {
  const slides = viewport.children;

  const clickedSlide = slides[clickedSlideIndex];

  clickedSlide.scrollIntoView({ block: 'nearest', inline: 'start' });
};

export function useCarousel(): UseCarouselReturn {
  const viewportRef = useRef<HTMLDivElement>(null);

  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);

  return {
    viewportRef,
    activeSlideIndex,
    handleSlideClick: (clickedSlideIndex) =>
      handleSlideClick(viewportRef.current!, clickedSlideIndex),
    handleSlideScroll: (event) =>
      setActiveSlideIndex(getActiveSlideIndex(event.currentTarget)),
  };
}
