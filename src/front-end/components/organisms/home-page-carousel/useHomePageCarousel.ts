import {
  type RefObject,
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

type ViewportMeasurements = Pick<
  HTMLDivElement,
  'clientWidth' | 'scrollLeft'
>;

function calculateActiveSlideIndex({
  clientWidth,
  scrollLeft,
}: ViewportMeasurements): number {
  return clientWidth === 0 ? 0 : Math.round(scrollLeft / clientWidth);
}

function scrollViewportToSlide(
  viewport: HTMLDivElement | null,
  index: number,
  slideCount: number,
): void {
  if (!viewport || index < 0 || index >= slideCount) {
    return;
  }

  viewport.scrollTo({
    left: viewport.clientWidth * index,
    behavior: 'smooth',
  });
}

export function useHomePageCarousel({
  slideCount,
}: UseHomePageCarouselOptions): UseHomePageCarouselReturn {
  const viewportRef = useRef<HTMLDivElement>(null);

  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);

  const scrollToSlide = (index: number): void => {
    scrollViewportToSlide(viewportRef.current, index, slideCount);
  };

  const handleScroll = (event: UIEvent<HTMLDivElement>): void => {
    setActiveSlideIndex(calculateActiveSlideIndex(event.currentTarget));
  };

  return {
    viewportRef,
    activeSlideIndex,
    scrollToSlide,
    handleScroll,
  };
}
