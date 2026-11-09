import type { SlidePositions } from './types/getSlidePositionsTypes.ts';

export function getSlidePositions(viewport: HTMLDivElement): SlidePositions {
  const [firstSlide, secondSlide, thirdSlide] =
    viewport.querySelectorAll<HTMLDivElement>(':scope > div');

  const firstSlidePosition = 0;

  let secondSlidePosition: number | null = null;

  let thirdSlidePosition: number | null = null;

  /*
  Subtract the first slide's horizontal position to measure how far each
  later slide starts from it, including the gaps between slides. These
  distances identify the active slide as the user scrolls. Only measure
  slides that exist; missing slides keep their null position.
  */
  if (secondSlide !== undefined) {
    secondSlidePosition = secondSlide.offsetLeft - firstSlide.offsetLeft;
  }

  if (thirdSlide !== undefined) {
    thirdSlidePosition = thirdSlide.offsetLeft - firstSlide.offsetLeft;
  }

  return {
    firstSlidePosition,
    secondSlidePosition,
    thirdSlidePosition,
  };
}
