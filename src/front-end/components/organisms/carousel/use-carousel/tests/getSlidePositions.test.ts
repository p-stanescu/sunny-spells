import { describe, expect, it } from 'vitest';

import { getSlidePositions } from '../getSlidePositions.ts';

describe('getSlidePositions unit test cases', (): void => {
  it('returns each slide’s horizontal distance in pixels from the first slide’s left edge, excluding the initial offset', (): void => {
    const viewport = document.createElement('div');

    const slideOffsets = [32, 564, 1096, 1628];

    for (const offsetLeft of slideOffsets) {
      const slide = document.createElement('div');

      Object.defineProperty(slide, 'offsetLeft', { value: offsetLeft });

      viewport.append(slide);
    }

    const actualSlidePositions = getSlidePositions(viewport);

    const expectedSlidePositions = [0, 532, 1064, 1596];

    expect(actualSlidePositions).toEqual(expectedSlidePositions);
  });
});
