import { describe, expect, it } from 'vitest';

import { getSlidePositions } from '../getSlidePositions.ts';

describe('getSlidePositions unit test cases', (): void => {
  it('measures each slide from the first slide’s horizontal starting position', (): void => {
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
