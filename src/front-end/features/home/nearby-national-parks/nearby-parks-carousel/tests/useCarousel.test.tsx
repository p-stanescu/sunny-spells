import { fireEvent, render, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { useCarousel } from '../useCarousel.ts';

function renderCarousel(slideCount: number) {
  const { result } = renderHook(useCarousel);

  const { carouselTrackRef, handleSlideScroll } = result.current;

  const offsets = [32, 564, 1096].slice(0, slideCount);

  render(
    <div ref={carouselTrackRef} onScroll={handleSlideScroll}>
      {offsets.map((offset) => (
        <div key={offset} />
      ))}
    </div>,
  );

  const track = carouselTrackRef.current!;
  // JSDOM doesn't calculate slide positions.
  offsets.forEach((offsetLeft, index) => {
    Object.defineProperty(track.children[index], 'offsetLeft', {
      value: offsetLeft,
    });
  });

  return { result, track };
}

describe('useCarousel', () => {
  it.each([
    { slideCount: 3, scrollLeft: 0, expectedIndex: 0 },
    { slideCount: 3, scrollLeft: 532, expectedIndex: 1 },
    { slideCount: 3, scrollLeft: 1064, expectedIndex: 2 },
    { slideCount: 3, scrollLeft: 750, expectedIndex: 1 },
    { slideCount: 3, scrollLeft: 900, expectedIndex: 2 },
    // At the midpoint, the later slide wins.
    { slideCount: 3, scrollLeft: 266, expectedIndex: 1 },
    { slideCount: 3, scrollLeft: 798, expectedIndex: 2 },
    // Scrolling past either end keeps the index in range.
    { slideCount: 3, scrollLeft: -100, expectedIndex: 0 },
    { slideCount: 3, scrollLeft: 1200, expectedIndex: 2 },
    { slideCount: 2, scrollLeft: 1064, expectedIndex: 1 },
    { slideCount: 1, scrollLeft: 100, expectedIndex: 0 },
    { slideCount: 0, scrollLeft: 750, expectedIndex: 0 },
  ])(
    'selects index $expectedIndex at $scrollLeft pixels with $slideCount slides',
    ({ slideCount, scrollLeft, expectedIndex }) => {
      const { result, track } = renderCarousel(slideCount);

      fireEvent.scroll(track, { target: { scrollLeft } });

      expect(result.current.activeSlideIndex).toBe(expectedIndex);
    },
  );
});
