export function getActiveSlideIndex(
  slidePositions: ReadonlyArray<number>,
  viewportLeft: number,
): number {
  let activeSlideIndex = 0;

  let closestDistance = Infinity;

  for (const [slideIndex, slidePosition] of slidePositions.entries()) {
    const distanceFromViewport = Math.abs(slidePosition - viewportLeft);

    // The later slide wins when two slides are equally close.
    if (distanceFromViewport <= closestDistance) {
      activeSlideIndex = slideIndex;
      closestDistance = distanceFromViewport;
    }
  }

  return activeSlideIndex;
}
