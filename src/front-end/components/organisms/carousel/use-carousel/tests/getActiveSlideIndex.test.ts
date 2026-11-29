import { describe, expect, it } from 'vitest';

import { getActiveSlideIndex } from '../getActiveSlideIndex.ts';

describe('getActiveSlideIndex unit test cases', () => {
  describe('success test case', () => {
    const slidePositions = [0, 532, 1064];

    it.each([
      { viewportLeft: 0, expectedIndex: 0 },
      { viewportLeft: 532, expectedIndex: 1 },
      { viewportLeft: 1064, expectedIndex: 2 },
      { viewportLeft: 750, expectedIndex: 1 },
      { viewportLeft: 900, expectedIndex: 2 },
      { viewportLeft: -100, expectedIndex: 0 },
      { viewportLeft: 1200, expectedIndex: 2 },
    ])(
      'returns the nearest slide index $expectedIndex when scrolled horizontally by $viewportLeft pixels',
      ({ viewportLeft, expectedIndex }) => {
        const activeSlideIndex = getActiveSlideIndex(
          slidePositions,
          viewportLeft,
        );

        expect(activeSlideIndex).toBe(expectedIndex);
      },
    );

    it.each([
      { viewportLeft: 266, expectedIndex: 1 },
      { viewportLeft: 798, expectedIndex: 2 },
    ])(
      'returns the later slide index $expectedIndex when scrolling $viewportLeft pixels places two slides equally close',
      ({ viewportLeft, expectedIndex }) => {
        const activeSlideIndex = getActiveSlideIndex(
          slidePositions,
          viewportLeft,
        );

        expect(activeSlideIndex).toBe(expectedIndex);
      },
    );

    it('returns index 0 when scrolling past the start of the only slide', () => {
      const singleSlidePositions = [0];

      const activeSlideIndex = getActiveSlideIndex(singleSlidePositions, 100);

      expect(activeSlideIndex).toBe(0);
    });

    it('returns the last slide index when scrolling beyond a two-slide carousel', () => {
      const twoSlidePositions = [0, 532];

      const activeSlideIndex = getActiveSlideIndex(twoSlidePositions, 1064);

      expect(activeSlideIndex).toBe(1);
    });
  });
});
