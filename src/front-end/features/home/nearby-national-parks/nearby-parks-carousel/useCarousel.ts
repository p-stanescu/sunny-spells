import { useRef, useState } from 'react';

import { getActiveSlideIndex } from './getActiveSlideIndex.ts';
import type { UseCarouselReturn } from './types/useCarouselTypes.ts';

export function useCarousel(): UseCarouselReturn {
  const slidesContainerRef = useRef<HTMLDivElement>(null);

  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  return {
    carouselTrackRef: slidesContainerRef,
    activeSlideIndex,
    handleSlideClick: (index): void => {
      const selectedSlide = slidesContainerRef.current?.children[index];

      selectedSlide?.scrollIntoView({ block: 'nearest', inline: 'start' });
    },
    handleSlideScroll: (event) =>
      setActiveSlideIndex(getActiveSlideIndex(event.currentTarget)),
  };
}
