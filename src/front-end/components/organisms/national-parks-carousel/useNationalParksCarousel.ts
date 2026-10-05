import { type UIEvent, useRef, useState } from 'react';

import { getActiveSlideIndex } from './carouselBehaviour.ts';
import { getSlidePositions } from './carouselViewportAdapter.ts';
import type { UseNationalParksCarouselReturn } from './types/NationalParksCarouselHookTypes.ts';

export function useNationalParksCarousel(): UseNationalParksCarouselReturn {
  const viewportRef = useRef<HTMLDivElement>(null);

  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);

  const handleSlideDotClick = (clickedSlideIndex: number): void => {
    const viewport = viewportRef.current!;

    const slides = viewport.children;

    const clickedSlide = slides[clickedSlideIndex];

    clickedSlide.scrollIntoView({ block: 'nearest', inline: 'start' });
  };

  const handleSlideScroll = (event: UIEvent<HTMLDivElement>): void => {
    const viewport = event.currentTarget;

    const slidePositions = getSlidePositions(viewport);

    const viewportLeft = viewport.scrollLeft;

    const nextActiveSlideIndex = getActiveSlideIndex(
      slidePositions,
      viewportLeft,
    );

    setActiveSlideIndex(nextActiveSlideIndex);
  };

  return {
    viewportRef,
    activeSlideIndex,
    handleSlideDotClick,
    handleScroll: handleSlideScroll,
  };
}
