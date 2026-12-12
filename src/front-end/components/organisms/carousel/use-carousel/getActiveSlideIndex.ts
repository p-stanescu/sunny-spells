export function getActiveSlideIndex(viewport: HTMLDivElement): number {
  const slides = viewport.children as HTMLCollectionOf<HTMLDivElement>;
  if (slides.length < 2) return 0;

  const { scrollLeft } = viewport;
  const viewportPosition = slides[0].offsetLeft + scrollLeft;
  let closestDistance = Math.abs(scrollLeft);
  let activeSlideIndex = 0;

  for (let index = 1; index < slides.length; index++) {
    const distance = Math.abs(slides[index].offsetLeft - viewportPosition);

    // The later slide wins when two slides are equally close.
    if (distance <= closestDistance) {
      closestDistance = distance;
      activeSlideIndex = index;
    }
  }

  return activeSlideIndex;
}
