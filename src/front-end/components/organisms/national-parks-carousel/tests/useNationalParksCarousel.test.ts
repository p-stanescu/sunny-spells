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

    slide.scrollIntoView = vi.fn();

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
    const slidesContainer = createSlidesContainer([0, 500, 1000]);

    const { result } = renderHook(() => useNationalParksCarousel());

    result.current.slidesContainerRef.current = slidesContainer;

    act((): void => {
      result.current.handleSlideDotClick(2);
    });

    const clickedSlide = slidesContainer.children[2];

    expect(clickedSlide.scrollIntoView).toHaveBeenCalledWith({
      block: 'nearest',
      inline: 'start',
    });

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
