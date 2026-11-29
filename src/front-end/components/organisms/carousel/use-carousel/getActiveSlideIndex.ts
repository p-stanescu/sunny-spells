export function getActiveSlideIndex(viewport: HTMLDivElement): number {
  const slides = viewport.querySelectorAll<HTMLDivElement>(':scope > div');

  let activeSlideIndex = 0;

  slides.forEach((slide, slideIndex) => {
    const viewportPosition = slides[0].offsetLeft + viewport.scrollLeft;

    const distanceFromViewport = Math.abs(slide.offsetLeft - viewportPosition);

    const activeSlideDistanceFromViewport = Math.abs(
      slides[activeSlideIndex].offsetLeft - viewportPosition,
    );

    // The later slide wins when two slides are equally close.
    if (distanceFromViewport <= activeSlideDistanceFromViewport) {
      activeSlideIndex = slideIndex;
    }
  });

  return activeSlideIndex;
}
