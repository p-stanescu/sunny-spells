import type { SlidePositions } from './types/getSlidePositionsTypes.ts';

export function getActiveSlideIndex(
  slidePositions: SlidePositions,
  viewportLeft: number,
): number {
  const positions = [
    slidePositions.firstSlidePosition,
    slidePositions.secondSlidePosition,
    slidePositions.thirdSlidePosition,
  ];

  let activeSlideIndex = 0;

  let closestDistance = Math.abs(
    slidePositions.firstSlidePosition - viewportLeft,
  );

  for (const [slideIndex, slidePosition] of positions.entries()) {
    if (slidePosition === null) {
      continue;
    }

    const distanceFromViewport = Math.abs(slidePosition - viewportLeft);

    // The later slide wins when two slides are equally close.
    if (distanceFromViewport <= closestDistance) {
      activeSlideIndex = slideIndex;
      closestDistance = distanceFromViewport;
    }
  }

  return activeSlideIndex;
}
