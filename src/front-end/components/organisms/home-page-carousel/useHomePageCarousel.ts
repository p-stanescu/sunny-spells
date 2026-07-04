import {
  type Dispatch,
  type RefObject,
  type SetStateAction,
  type UIEvent,
  useRef,
  useState,
} from 'react';

type UseHomePageCarouselOptions = {
  slideCount: number;
};

type UseHomePageCarouselReturn = {
  viewportRef: RefObject<HTMLDivElement | null>;
  activeSlideIndex: number;
  scrollToSlide: (index: number) => void;
  handleScroll: (event: UIEvent<HTMLDivElement>) => void;
};

type ActiveSlideIndexSetter = Dispatch<SetStateAction<number>>;

function calculateActiveSlideIndex(viewport: HTMLDivElement): number {
  if (viewport.clientWidth === 0) {
    return 0;
  }

  return Math.round(viewport.scrollLeft / viewport.clientWidth);
}

function isValidSlideIndex(index: number, slideCount: number): boolean {
  return index >= 0 && index < slideCount;
}

function scrollToSlideHandler(
  viewportRef: RefObject<HTMLDivElement | null>,
  slideCount: number,
  index: number,
): void {
  const viewport = viewportRef.current;

  if (!viewport || !isValidSlideIndex(index, slideCount)) {
    return;
  }

  viewport.scrollTo({
    left: viewport.clientWidth * index,
    behavior: 'smooth',
  });
}

function handleScrollHandler(
  setActiveSlideIndex: ActiveSlideIndexSetter,
  event: UIEvent<HTMLDivElement>,
): void {
  const nextSlideIndex = calculateActiveSlideIndex(event.currentTarget);

  setActiveSlideIndex(nextSlideIndex);
}

export function useHomePageCarousel({
  slideCount,
}: UseHomePageCarouselOptions): UseHomePageCarouselReturn {
  const viewportRef = useRef<HTMLDivElement>(null);

  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);

  const scrollToSlide = scrollToSlideHandler.bind(
    null,
    viewportRef,
    slideCount,
  );

  const handleScroll = handleScrollHandler.bind(null, setActiveSlideIndex);

  return {
    viewportRef,
    activeSlideIndex,
    scrollToSlide,
    handleScroll,
  };
}
