export function getActiveSlideIndex(
  slidePositions: ReadonlyArray<number>,
  viewportLeft: number,
): number {
  let activeSlideIndex = 0;

  for (const [slideIndex, slidePosition] of slidePositions.entries()) {
    const distanceFromViewport = Math.abs(slidePosition - viewportLeft);

    const closestDistance = Math.abs(
      slidePositions[activeSlideIndex] - viewportLeft,
    );

    // The later slide wins when two slides are equally close.
    if (distanceFromViewport <= closestDistance) {
      activeSlideIndex = slideIndex;
    }
  }

  return activeSlideIndex;
}
