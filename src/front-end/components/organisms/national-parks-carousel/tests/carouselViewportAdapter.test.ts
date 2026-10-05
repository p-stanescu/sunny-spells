import { describe, expect, it } from 'vitest';

import { getSlidePositions } from '../carouselViewportAdapter.ts';

describe('getSlidePositions', (): void => {
  it('measures each slide from the first slide’s horizontal starting position', (): void => {
    const slidesContainer = document.createElement('div');

    const slideOffsets = [32, 564, 1096];

    for (const offsetLeft of slideOffsets) {
      const slide = document.createElement('div');

      Object.defineProperty(slide, 'offsetLeft', { value: offsetLeft });

      slidesContainer.append(slide);
    }

    expect(getSlidePositions(slidesContainer)).toEqual({
      firstSlidePosition: 0,
      secondSlidePosition: 532,
      thirdSlidePosition: 1064,
    });
  });
});
