import type { UIEvent } from 'react';

import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { useNationalParksCarousel } from '../useNationalParksCarousel.ts';

function createViewport(slideOffsets: number[]): HTMLDivElement {
  const viewport = document.createElement('div');

  for (const offsetLeft of slideOffsets) {
    const slide = document.createElement('div');

    Object.defineProperty(slide, 'offsetLeft', { value: offsetLeft });

    slide.scrollIntoView = vi.fn();

    viewport.append(slide);
  }

  return viewport;
}

function createScrollEvent(viewport: HTMLDivElement): UIEvent<HTMLDivElement> {
  return {
    currentTarget: viewport,
  } as UIEvent<HTMLDivElement>;
}

describe('useNationalParksCarousel unit test cases', (): void => {
  it('starts on the first slide', (): void => {
    const { result } = renderHook(() => useNationalParksCarousel());

    expect(result.current.activeSlideIndex).toBe(0);
  });

  it('scrolls to the clicked slide without changing the active slide', (): void => {
    const viewport = createViewport([0, 500, 1000]);

    const { result } = renderHook(() => useNationalParksCarousel());

    result.current.viewportRef.current = viewport;

    result.current.handleSlideSelection(2);

    const clickedSlide = viewport.children[2];

    expect(clickedSlide.scrollIntoView).toHaveBeenCalledWith({
      block: 'nearest',
      inline: 'start',
    });

    expect(result.current.activeSlideIndex).toBe(0);
  });

  it('updates the active slide when the viewport scrolls', (): void => {
    const viewport = createViewport([0, 500, 1000]);

    viewport.scrollLeft = 500;

    const { result } = renderHook(() => useNationalParksCarousel());

    act((): void => {
      result.current.handleScroll(createScrollEvent(viewport));
    });

    expect(result.current.activeSlideIndex).toBe(1);
  });

  it('uses slide offsets to find the nearest slide when there is a gap', (): void => {
    const viewport = createViewport([0, 532, 1064]);

    viewport.scrollLeft = 750;

    const { result } = renderHook(() => useNationalParksCarousel());

    act((): void => {
      result.current.handleScroll(createScrollEvent(viewport));
    });

    expect(result.current.activeSlideIndex).toBe(1);
  });
});
