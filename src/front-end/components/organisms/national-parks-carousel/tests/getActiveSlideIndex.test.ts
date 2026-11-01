import { describe, expect, it } from 'vitest';

import { getActiveSlideIndex } from '../getActiveSlideIndex.ts';
import type { SlidePositions } from '../types/getSlidePositionsTypes.ts';

describe('getActiveSlideIndex unit test cases', () => {
  describe('success test case', () => {
    const slidePositions: SlidePositions = {
      firstSlidePosition: 0,
      secondSlidePosition: 532,
      thirdSlidePosition: 1064,
    };

    it.each([
      { viewportLeft: 0, expectedIndex: 0 },
      { viewportLeft: 532, expectedIndex: 1 },
      { viewportLeft: 1064, expectedIndex: 2 },
      { viewportLeft: 750, expectedIndex: 1 },
      { viewportLeft: 900, expectedIndex: 2 },
      { viewportLeft: -100, expectedIndex: 0 },
      { viewportLeft: 1200, expectedIndex: 2 },
    ])(
      'should select slide $expectedIndex when the viewport is at $viewportLeft',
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
      'should select the later slide when equally close to two slides at $viewportLeft',
      ({ viewportLeft, expectedIndex }) => {
        const activeSlideIndex = getActiveSlideIndex(
          slidePositions,
          viewportLeft,
        );

        expect(activeSlideIndex).toBe(expectedIndex);
      },
    );

    it('should select the first slide when it is the only slide', () => {
      const singleSlidePositions: SlidePositions = {
        firstSlidePosition: 0,
        secondSlidePosition: null,
        thirdSlidePosition: null,
      };

      const activeSlideIndex = getActiveSlideIndex(singleSlidePositions, 100);

      expect(activeSlideIndex).toBe(0);
    });

    it('should select the second slide when there is no third slide', () => {
      const twoSlidePositions: SlidePositions = {
        firstSlidePosition: 0,
        secondSlidePosition: 532,
        thirdSlidePosition: null,
      };

      const activeSlideIndex = getActiveSlideIndex(twoSlidePositions, 1064);

      expect(activeSlideIndex).toBe(1);
    });
  });
});
