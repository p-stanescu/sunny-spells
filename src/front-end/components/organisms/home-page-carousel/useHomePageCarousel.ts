import {
  type KeyboardEvent,
  type UIEvent,
  useEffect,
  useRef,
  useState,
} from 'react';

type UseHomePageCarouselOptions = {
  slideCount: number;
};

export function useHomePageCarousel({
  slideCount,
}: UseHomePageCarouselOptions) {
  const viewportRef = useRef<HTMLDivElement>(null);

  const slideRefs = useRef<Array<HTMLDivElement | null>>([]);

  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const hasPreviousSlide = activeSlideIndex > 0;

  const hasNextSlide = activeSlideIndex < slideCount - 1;

  function setSlideRef(index: number, element: HTMLDivElement | null) {
    slideRefs.current[index] = element;
  }

  function scrollToSlide(index: number) {
    const slide = slideRefs.current[index];

    if (!slide || index < 0 || index >= slideCount) {
      return;
    }

    slide.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'start',
    });

    setActiveSlideIndex(index);
  }

  function showPreviousSlide() {
    scrollToSlide(activeSlideIndex - 1);
  }

  function showNextSlide() {
    scrollToSlide(activeSlideIndex + 1);
  }

  function handleScroll(event: UIEvent<HTMLDivElement>) {
    const viewport = event.currentTarget;

    let nearestSlideIndex = 0;

    let nearestDistance = Number.POSITIVE_INFINITY;

    slideRefs.current.forEach((slide, index) => {
      if (!slide) {
        return;
      }

      const distance = Math.abs(slide.offsetLeft - viewport.scrollLeft);

      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestSlideIndex = index;
      }
    });

    setActiveSlideIndex(nearestSlideIndex);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault();
        showPreviousSlide();
        break;

      case 'ArrowRight':
        event.preventDefault();
        showNextSlide();
        break;

      case 'Home':
        event.preventDefault();
        scrollToSlide(0);
        break;

      case 'End':
        event.preventDefault();
        scrollToSlide(slideCount - 1);
        break;
    }
  }

  useEffect(() => {
    slideRefs.current = slideRefs.current.slice(0, slideCount);

    setActiveSlideIndex((currentIndex) =>
      Math.min(currentIndex, Math.max(slideCount - 1, 0)),
    );
  }, [slideCount]);

  return {
    activeSlideIndex,
    viewportRef,
    setSlideRef,
    scrollToSlide,
    showPreviousSlide,
    showNextSlide,
    handleScroll,
    handleKeyDown,
    hasPreviousSlide,
    hasNextSlide,
  };
}
