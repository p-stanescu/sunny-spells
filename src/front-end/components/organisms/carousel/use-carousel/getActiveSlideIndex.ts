export function getActiveSlideIndex(
  carouselSlidesTrack: HTMLDivElement,
): number {
  const slides =
    carouselSlidesTrack.children as HTMLCollectionOf<HTMLDivElement>;
  if (slides.length < 2) return 0;

  const { scrollLeft } = carouselSlidesTrack;
  const trackPosition = slides[0].offsetLeft + scrollLeft;
  let closestDistance = Math.abs(scrollLeft);
  let activeSlideIndex = 0;

  for (let index = 1; index < slides.length; index++) {
    const distance = Math.abs(slides[index].offsetLeft - trackPosition);

    // The later slide wins when two slides are equally close.
    if (distance <= closestDistance) {
      closestDistance = distance;
      activeSlideIndex = index;
    }
  }

  return activeSlideIndex;
}
