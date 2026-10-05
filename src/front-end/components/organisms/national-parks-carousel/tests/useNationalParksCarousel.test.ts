import type { UIEvent } from 'react';

import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { useNationalParksCarousel } from '../useNationalParksCarousel.ts';

function createViewport(): HTMLDivElement {
  const viewport = document.createElement('div');

  Object.defineProperty(viewport, 'scrollLeft', {
    configurable: true,
    writable: true,
    value: 0,
  });

  viewport.scrollTo = vi.fn();

  return viewport;
}

function createScrollEvent(viewport: HTMLDivElement): UIEvent<HTMLDivElement> {
  return {
    currentTarget: viewport,
  } as UIEvent<HTMLDivElement>;
}

function createSlidesContainer(offsets: number[]): HTMLDivElement {
  const slidesContainer = document.createElement('div');

  for (const offset of offsets) {
    const slide = document.createElement('div');

    Object.defineProperty(slide, 'offsetLeft', { value: offset });

    slidesContainer.append(slide);
  }

  return slidesContainer;
}

describe('useNationalParksCarousel', (): void => {
  it('starts on the first slide', (): void => {
    const { result } = renderHook(() => useNationalParksCarousel());

    expect(result.current.activeSlideIndex).toBe(0);
  });

  it('scrolls to the clicked slide without immediately changing the active slide', (): void => {
    const viewport = createViewport();

    const slidesContainer = createSlidesContainer([0, 500, 1000]);

    const { result } = renderHook(() => useNationalParksCarousel());

    result.current.viewportRef.current = viewport;

    result.current.slidesContainerRef.current = slidesContainer;

    act((): void => {
      result.current.handleSlideDotClick(2);
    });

    expect(viewport.scrollTo).toHaveBeenCalledWith({
      left: 1000,
      behavior: 'smooth',
    });

    expect(result.current.activeSlideIndex).toBe(0);
  });

  it('includes the gap between slides when calculating the scroll position', (): void => {
    const viewport = createViewport();

    const slidesContainer = createSlidesContainer([32, 564, 1096]);

    viewport.append(document.createElement('div'), slidesContainer);

    const { result } = renderHook(() => useNationalParksCarousel());

    result.current.viewportRef.current = viewport;

    result.current.slidesContainerRef.current = slidesContainer;

    act((): void => {
      result.current.handleSlideDotClick(2);
    });

    expect(viewport.scrollTo).toHaveBeenCalledWith({
      left: 1064,
      behavior: 'smooth',
    });
  });

  it('does not scroll to an invalid slide index', (): void => {
    const viewport = createViewport();

    const slidesContainer = createSlidesContainer([0, 500, 1000]);

    const { result } = renderHook(() => useNationalParksCarousel());

    result.current.viewportRef.current = viewport;

    result.current.slidesContainerRef.current = slidesContainer;

    act((): void => {
      result.current.handleSlideDotClick(3);
    });

    expect(viewport.scrollTo).not.toHaveBeenCalled();
    expect(result.current.activeSlideIndex).toBe(0);
  });

  it('updates the active slide when the viewport scrolls', (): void => {
    const viewport = createViewport();

    const slidesContainer = createSlidesContainer([0, 500, 1000]);

    Object.defineProperty(viewport, 'scrollLeft', {
      configurable: true,
      writable: true,
      value: 500,
    });

    const { result } = renderHook(() => useNationalParksCarousel());

    result.current.slidesContainerRef.current = slidesContainer;

    act((): void => {
      result.current.handleScroll(createScrollEvent(viewport));
    });

    expect(result.current.activeSlideIndex).toBe(1);
  });

  it('uses slide offsets to find the nearest slide when there is a gap', (): void => {
    const viewport = createViewport();

    const slidesContainer = createSlidesContainer([0, 532, 1064]);

    viewport.append(slidesContainer);

    Object.defineProperty(viewport, 'scrollLeft', {
      configurable: true,
      writable: true,
      value: 750,
    });

    const { result } = renderHook(() => useNationalParksCarousel());

    result.current.slidesContainerRef.current = slidesContainer;

    act((): void => {
      result.current.handleScroll(createScrollEvent(viewport));
    });

    expect(result.current.activeSlideIndex).toBe(1);
  });
});
