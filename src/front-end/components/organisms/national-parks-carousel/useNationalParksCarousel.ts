import { type UIEvent, useLayoutEffect, useRef, useState } from 'react';

import { getActiveSlideIndex } from './carouselBehavior.ts';
import {
  observeViewportResize,
  getSlidePositions,
  scrollViewportToSlide,
} from './carouselViewportAdapter.ts';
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

  const activeSlideIndexRef = useRef(activeSlideIndex);

  activeSlideIndexRef.current = activeSlideIndex;

  useLayoutEffect(() => {
    const viewport = viewportRef.current;

    const slidesContainer = slidesContainerRef.current;

    if (!viewport || !slidesContainer) {
      return;
    }

    const lastSlideIndex = Math.max(0, slideCount - 1);

    const availableIndex = Math.min(
      activeSlideIndexRef.current,
      lastSlideIndex,
    );

    activeSlideIndexRef.current = availableIndex;
    setActiveSlideIndex(availableIndex);

    const alignActiveSlide = (): void => {
      const currentIndex = activeSlideIndexRef.current;

      const slidePositions = getSlidePositions(slidesContainer);

      scrollViewportToSlide(viewport, slidePositions, currentIndex, 'auto');
    };

    alignActiveSlide();

    return observeViewportResize(viewport, alignActiveSlide);
  }, [slideCount]);

  const scrollToSlide = (index: number): void => {
    const viewport = viewportRef.current;

    const slidesContainer = slidesContainerRef.current;

    if (!viewport || !slidesContainer) {
      return;
    }

    const slidePositions = getSlidePositions(slidesContainer);

    scrollViewportToSlide(viewport, slidePositions, index);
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

    activeSlideIndexRef.current = nextSlideIndex;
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
