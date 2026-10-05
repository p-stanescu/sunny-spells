import { type UIEvent, useRef, useState } from 'react';

import { getActiveSlideIndex } from './carouselBehaviour.ts';
import { getSlidePositions } from './carouselViewportAdapter.ts';
import type { UseNationalParksCarouselReturn } from './types/NationalParksCarouselHookTypes.ts';

export function useNationalParksCarousel(): UseNationalParksCarouselReturn {
  const slidesContainerRef = useRef<HTMLDivElement>(null);

  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);

  const handleSlideDotClick = (clickedSlideIndex: number): void => {
    const slidesContainer = slidesContainerRef.current!;

    const slides = slidesContainer.children;

    const clickedSlide = slides[clickedSlideIndex];

    clickedSlide.scrollIntoView({ block: 'nearest', inline: 'start' });
  };

  const handleSlideScroll = (event: UIEvent<HTMLDivElement>): void => {
    const viewport = event.currentTarget;

    const slidesContainer = slidesContainerRef.current!;

    const slidePositions = getSlidePositions(slidesContainer);

    const viewportLeft = viewport.scrollLeft;

    const nextActiveSlideIndex = getActiveSlideIndex(
      slidePositions,
      viewportLeft,
    );

    setActiveSlideIndex(nextActiveSlideIndex);
  };

  return {
    slidesContainerRef,
    activeSlideIndex,
    handleSlideDotClick,
    handleScroll: handleSlideScroll,
  };
}
