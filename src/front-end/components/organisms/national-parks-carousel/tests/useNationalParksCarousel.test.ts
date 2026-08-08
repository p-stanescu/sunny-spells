import type { UIEvent } from 'react';

import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { useNationalParksCarousel } from '../useNationalParksCarousel.ts';

function createViewport(): HTMLDivElement {
  const viewport = document.createElement('div');

  Object.defineProperty(viewport, 'clientWidth', {
    configurable: true,
    value: 500,
  });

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

describe('useNationalParksCarousel', (): void => {
  it('starts on the first slide', (): void => {
    const { result } = renderHook(() =>
      useNationalParksCarousel({ slideCount: 3 }),
    );

    expect(result.current.activeSlideIndex).toBe(0);
  });

  it('scrolls to the requested slide without immediately changing the active slide', (): void => {
    const viewport = createViewport();

    const { result } = renderHook(() =>
      useNationalParksCarousel({ slideCount: 3 }),
    );

    result.current.viewportRef.current = viewport;

    act((): void => {
      result.current.scrollToSlide(2);
    });

    expect(viewport.scrollTo).toHaveBeenCalledWith({
      left: 1000,
      behavior: 'smooth',
    });

    expect(result.current.activeSlideIndex).toBe(0);
  });

  it('includes the gap between slides when calculating the scroll position', (): void => {
    const viewport = createViewport();

    const track = document.createElement('div');

    const slides = Array.from({ length: 3 }, () =>
      document.createElement('div'),
    );

    slides.forEach((slide, index) => {
      Object.defineProperty(slide, 'offsetLeft', {
        configurable: true,
        value: 32 + index * 532,
      });

      track.append(slide);
    });

    viewport.append(track);

    const { result } = renderHook(() =>
      useNationalParksCarousel({ slideCount: 3 }),
    );

    result.current.viewportRef.current = viewport;

    act((): void => {
      result.current.scrollToSlide(2);
    });

    expect(viewport.scrollTo).toHaveBeenCalledWith({
      left: 1064,
      behavior: 'smooth',
    });
  });

  it('does not scroll to an invalid slide index', (): void => {
    const viewport = createViewport();

    const { result } = renderHook(() =>
      useNationalParksCarousel({ slideCount: 3 }),
    );

    result.current.viewportRef.current = viewport;

    act((): void => {
      result.current.scrollToSlide(3);
    });

    expect(viewport.scrollTo).not.toHaveBeenCalled();
    expect(result.current.activeSlideIndex).toBe(0);
  });

  it('updates the active slide when the viewport scrolls', (): void => {
    const viewport = createViewport();

    Object.defineProperty(viewport, 'scrollLeft', {
      configurable: true,
      writable: true,
      value: 500,
    });

    const { result } = renderHook(() =>
      useNationalParksCarousel({ slideCount: 3 }),
    );

    act((): void => {
      result.current.handleScroll(createScrollEvent(viewport));
    });

    expect(result.current.activeSlideIndex).toBe(1);
  });

  it('rounds to the nearest slide while scrolling', (): void => {
    const viewport = createViewport();

    Object.defineProperty(viewport, 'scrollLeft', {
      configurable: true,
      writable: true,
      value: 750,
    });

    const { result } = renderHook(() =>
      useNationalParksCarousel({ slideCount: 3 }),
    );

    act((): void => {
      result.current.handleScroll(createScrollEvent(viewport));
    });

    expect(result.current.activeSlideIndex).toBe(2);
  });

  it('returns the first slide when the viewport has no width', (): void => {
    const viewport = createViewport();

    Object.defineProperty(viewport, 'clientWidth', {
      configurable: true,
      value: 0,
    });

    Object.defineProperty(viewport, 'scrollLeft', {
      configurable: true,
      writable: true,
      value: 500,
    });

    const { result } = renderHook(() =>
      useNationalParksCarousel({ slideCount: 3 }),
    );

    act((): void => {
      result.current.handleScroll(createScrollEvent(viewport));
    });

    expect(result.current.activeSlideIndex).toBe(0);
  });
});
