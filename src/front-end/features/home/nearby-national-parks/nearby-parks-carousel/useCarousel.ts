import { useRef, useState } from 'react';

import { getActiveSlideIndex } from './getActiveSlideIndex.ts';
import type { UseCarouselReturn } from './types/useCarouselTypes.ts';

export function useCarousel(): UseCarouselReturn {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  return {
    trackRef,
    activeSlideIndex,
    handleSlideClick: (index) =>
      trackRef.current?.children[index]?.scrollIntoView({
        block: 'nearest',
        inline: 'start',
      }),
    handleSlideScroll: (event) =>
      setActiveSlideIndex(getActiveSlideIndex(event.currentTarget)),
  };
}
