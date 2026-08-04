import { type UIEvent, useRef, useState } from 'react';

import type {
  UseHomePageCarouselOptions,
  UseHomePageCarouselReturn,
} from './types/HomePageCarouselHookTypes.ts';

function scrollViewportToSlide(
  viewport: HTMLDivElement | null,
  index: number,
  slideCount: number,
): void {
  if (!viewport || index < 0 || index >= slideCount) {
    return;
  }

  viewport.scrollTo({
    left: viewport.clientWidth * index,
    behavior: 'smooth',
  });
}

export function useHomePageCarousel({
  slideCount,
}: UseHomePageCarouselOptions): UseHomePageCarouselReturn {
  const viewportRef = useRef<HTMLDivElement>(null);

  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);

  const scrollToSlide = (index: number): void => {
    scrollViewportToSlide(viewportRef.current, index, slideCount);
  };

  const handleScroll = (event: UIEvent<HTMLDivElement>): void => {
    const { clientWidth, scrollLeft } = event.currentTarget;

    const nextSlideIndex =
      clientWidth === 0 ? 0 : Math.round(scrollLeft / clientWidth);

    setActiveSlideIndex(nextSlideIndex);
  };

  return {
    viewportRef,
    activeSlideIndex,
    scrollToSlide,
    handleScroll,
  };
}
