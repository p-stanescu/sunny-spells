import { type Dispatch, type SetStateAction, useRef, useState } from 'react';

import { getActiveSlideIndex } from './getActiveSlideIndex.ts';
import { getSlidePositions } from './getSlidePositions.ts';
import type { UseNationalParksCarouselReturn } from './types/useNationalParksCarouselTypes.ts';

export const handleSlideSelection = (
  viewport: HTMLDivElement,
  clickedSlideIndex: number,
): void => {
  const slides = viewport.children;

  const clickedSlide = slides[clickedSlideIndex];

  clickedSlide.scrollIntoView({ block: 'nearest', inline: 'start' });
};

export const handleSlideScroll = (
  viewport: HTMLDivElement,
  setActiveSlideIndex: Dispatch<SetStateAction<number>>,
): void => {
  const slidePositions = getSlidePositions(viewport);

  const viewportLeft = viewport.scrollLeft;

  const nextActiveSlideIndex = getActiveSlideIndex(
    slidePositions,
    viewportLeft,
  );

  setActiveSlideIndex(nextActiveSlideIndex);
};

export function useNationalParksCarousel(): UseNationalParksCarouselReturn {
  const viewportRef = useRef<HTMLDivElement>(null);

  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);

  return {
    viewportRef,
    activeSlideIndex,
    handleSlideSelection: (clickedSlideIndex) =>
      handleSlideSelection(viewportRef.current!, clickedSlideIndex),
    handleScroll: (event) =>
      handleSlideScroll(event.currentTarget, setActiveSlideIndex),
  };
}
