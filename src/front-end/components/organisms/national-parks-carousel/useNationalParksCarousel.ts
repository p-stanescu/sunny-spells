import { type UIEvent, useLayoutEffect, useRef, useState } from 'react';

import { getActiveSlideIndex } from './carouselBehavior.ts';
import { getSlidePositions, scrollSlide } from './carouselViewportAdapter.ts';
import type {
  UseNationalParksCarouselOptions,
  UseNationalParksCarouselReturn,
} from './types/NationalParksCarouselHookTypes.ts';

export function useNationalParksCarousel({
  slideCount,
}: UseNationalParksCarouselOptions): UseNationalParksCarouselReturn {
  const viewportRef = useRef<HTMLDivElement>(null);

  const slidesContainerRef = useRef<HTMLDivElement>(null);

  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);

  useLayoutEffect(() => {
    const lastSlideIndex = Math.max(0, slideCount - 1);

    setActiveSlideIndex((currentIndex) =>
      Math.min(currentIndex, lastSlideIndex),
    );
  }, [slideCount]);

  const scrollToSlide = (index: number): void => {
    const viewport = viewportRef.current;

    const slidesContainer = slidesContainerRef.current;

    if (!viewport || !slidesContainer) {
      return;
    }

    const slidePositions = getSlidePositions(slidesContainer);

    scrollSlide(viewport, slidePositions, index);
  };

  const handleScroll = (event: UIEvent<HTMLDivElement>): void => {
    const viewport = event.currentTarget;

    let nextSlideIndex = 0;

    if (viewport.clientWidth > 0) {
      const slidesContainer = slidesContainerRef.current;

      if (!slidesContainer) {
        return;
      }

      const slidePositions = getSlidePositions(slidesContainer);

      const viewportLeft = viewport.scrollLeft;

      nextSlideIndex = getActiveSlideIndex(slidePositions, viewportLeft);
    }

    setActiveSlideIndex(nextSlideIndex);
  };

  return {
    viewportRef,
    slidesContainerRef,
    activeSlideIndex,
    scrollToSlide,
    handleScroll,
  };
}
