import {
  getRequestedSlidePosition,
  type SlidePositions,
} from './carouselBehavior.ts';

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

export function scrollViewportToSlide(
  viewport: HTMLDivElement,
  slidePositions: SlidePositions,
  index: number,
  behavior: ScrollBehavior = 'smooth',
): void {
  const position = getRequestedSlidePosition(slidePositions, index);

  if (position === null) {
    return;
  }

  viewport.scrollTo({ left: position, behavior });
}

export function observeViewportResize(
  viewport: HTMLDivElement,
  onResize: () => void,
): () => void {
  if (typeof ResizeObserver === 'undefined') {
    return (): void => {};
  }

  const observer = new ResizeObserver(onResize);

  observer.observe(viewport);

  return (): void => {
    observer.disconnect();
  };
}
