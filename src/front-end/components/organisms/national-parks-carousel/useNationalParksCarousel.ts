import { type UIEvent, useRef, useState } from 'react';

import { getActiveSlideIndex } from './carouselBehaviour.ts';
import { getSlidePositions, scrollSlide } from './carouselViewportAdapter.ts';
import type { UseNationalParksCarouselReturn } from './types/NationalParksCarouselHookTypes.ts';

export function useNationalParksCarousel(): UseNationalParksCarouselReturn {
  const viewportRef = useRef<HTMLDivElement>(null);

  const slidesContainerRef = useRef<HTMLDivElement>(null);

  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);

  const handleSlideDotClick = (clickedSlideIndex: number): void => {
    const viewport = viewportRef.current!;

    const slidesContainer = slidesContainerRef.current!;

    const slidePositions = getSlidePositions(slidesContainer);

    scrollSlide(viewport, slidePositions, clickedSlideIndex);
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
    viewportRef,
    slidesContainerRef,
    activeSlideIndex,
    handleSlideDotClick,
    handleScroll: handleSlideScroll,
  };
}
