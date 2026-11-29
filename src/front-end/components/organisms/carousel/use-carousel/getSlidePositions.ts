/**
Returns each slide's horizontal distance from the first slide, in CSS pixels.
The carousel compares these distances with its horizontal scroll position to
identify the active slide.

Reads the viewport's direct slide divs in order and subtracts the first slide's
offsetLeft from each slide's offsetLeft. This makes the first distance zero
and includes preceding slide widths and gaps in each later distance.
For example, left-edge positions [32, 564, 1096] become [0, 532, 1064].

@param viewport - The scrolling container whose direct child divs are the slides.
@returns Horizontal distances in CSS pixels, in slide order, starting at zero.
Returns an empty array when the viewport contains no slides.
*/
export function getSlidePositions(
  viewport: HTMLDivElement,
): ReadonlyArray<number> {
  const slides = viewport.querySelectorAll<HTMLDivElement>(':scope > div');

  const slidePositions = Array.from(
    slides,
    (slide) => slide.offsetLeft - slides[0].offsetLeft,
  );

  return slidePositions;
}
