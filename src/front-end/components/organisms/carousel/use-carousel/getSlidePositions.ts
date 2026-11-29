export function getSlidePositions(
  viewport: HTMLDivElement,
): ReadonlyArray<number> {
  const slides = viewport.querySelectorAll<HTMLDivElement>(':scope > div');

  // Measure from the first slide, including the gaps between slides.
  return Array.from(slides, (slide) => slide.offsetLeft - slides[0].offsetLeft);
}
