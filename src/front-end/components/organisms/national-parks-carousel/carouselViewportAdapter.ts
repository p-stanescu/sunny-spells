import {
  getClickedSlidePosition,
  type SlidePositions,
} from './carouselBehaviour.ts';

export function getSlidePositions(
  slidesContainer: HTMLDivElement,
): SlidePositions {
  const slides =
    slidesContainer.querySelectorAll<HTMLDivElement>(':scope > div');

  const firstSlide = slides[0];

  const firstSlidePosition = 0;

  let secondSlidePosition: number | null = null;

  let thirdSlidePosition: number | null = null;

  for (let slideIndex = 1; slideIndex < slides.length; slideIndex += 1) {
    const slide = slides[slideIndex];

    // offsetLeft gives each slide's horizontal starting position.
    const position = slide.offsetLeft - firstSlide.offsetLeft;

    if (slideIndex === 1) {
      secondSlidePosition = position;
    }

    if (slideIndex === 2) {
      thirdSlidePosition = position;
    }
  }

  return {
    firstSlidePosition,
    secondSlidePosition,
    thirdSlidePosition,
  };
}

export function scrollSlide(
  viewport: HTMLDivElement,
  slidePositions: SlidePositions,
  clickedSlideIndex: number,
): void {
  const slidePosition = getClickedSlidePosition(
    slidePositions,
    clickedSlideIndex,
  );

  if (slidePosition === null) {
    return;
  }

  viewport.scrollTo({ left: slidePosition, behavior: 'smooth' });
}
