import { type UIEvent, useLayoutEffect, useRef, useState } from 'react';

import type {
  UseNationalParksCarouselOptions,
  UseNationalParksCarouselReturn,
} from './types/NationalParksCarouselHookTypes.ts';

function scrollViewportToSlide(
  viewport: HTMLDivElement | null,
  index: number,
  slideCount: number,
  behavior: ScrollBehavior = 'smooth',
): void {
  if (!viewport || index < 0 || index >= slideCount) {
    return;
  }

  const slides = viewport.firstElementChild?.children;

  const firstSlide = slides?.item(0);

  const targetSlide = slides?.item(index);

  const targetScrollPosition =
    firstSlide instanceof HTMLElement && targetSlide instanceof HTMLElement
      ? targetSlide.offsetLeft - firstSlide.offsetLeft
      : viewport.clientWidth * index;

  viewport.scrollTo({
    left: targetScrollPosition,
    behavior,
  });
}

export function useNationalParksCarousel({
  slideCount,
}: UseNationalParksCarouselOptions): UseNationalParksCarouselReturn {
  const viewportRef = useRef<HTMLDivElement>(null);

  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);

  const activeSlideIndexRef = useRef(activeSlideIndex);

  activeSlideIndexRef.current = activeSlideIndex;

  useLayoutEffect(() => {
    const viewport = viewportRef.current;

    if (!viewport) {
      return;
    }

    const alignActiveSlide = (): void => {
      scrollViewportToSlide(
        viewport,
        activeSlideIndexRef.current,
        slideCount,
        'auto',
      );
    };

    alignActiveSlide();

    if (typeof ResizeObserver === 'undefined') {
      return;
    }

    const resizeObserver = new ResizeObserver(alignActiveSlide);

    resizeObserver.observe(viewport);

    return (): void => {
      resizeObserver.disconnect();
    };
  }, [slideCount]);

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
