import { describe, expect, it } from 'vitest';

import { getActiveSlideIndex } from '../getActiveSlideIndex.ts';

describe('getActiveSlideIndex unit test cases', () => {
  const testSlideOffsets = [32, 564, 1096];

  const setupViewport = (
    slideOffsets: ReadonlyArray<number>,
    scrollLeft: number,
  ): HTMLDivElement => {
    const viewport = document.createElement('div');

    // JSDOM does not calculate layout, so provide the slides' measured offsets.
    for (const offsetLeft of slideOffsets) {
      const slide = document.createElement('div');

      Object.defineProperty(slide, 'offsetLeft', { value: offsetLeft });
      viewport.append(slide);
    }

    viewport.scrollLeft = scrollLeft;

    return viewport;
  };

  describe('success test case', () => {
    it.each([
      { viewportLeft: 0, expectedIndex: 0 },
      { viewportLeft: 532, expectedIndex: 1 },
      { viewportLeft: 1064, expectedIndex: 2 },
      { viewportLeft: 750, expectedIndex: 1 },
      { viewportLeft: 900, expectedIndex: 2 },
      { viewportLeft: -100, expectedIndex: 0 },
      { viewportLeft: 1200, expectedIndex: 2 },
    ])(
      'returns the nearest slide index $expectedIndex when scrolled by $viewportLeft pixels, accounting for the initial slide offset',
      ({ viewportLeft, expectedIndex }) => {
        const viewport = setupViewport(testSlideOffsets, viewportLeft);

        const actualActiveSlideIndex = getActiveSlideIndex(viewport);

        expect(actualActiveSlideIndex).toBe(expectedIndex);
      },
    );

    it.each([
      { viewportLeft: 266, expectedIndex: 1 },
      { viewportLeft: 798, expectedIndex: 2 },
    ])(
      'returns the later slide index $expectedIndex when scrolling $viewportLeft pixels places two slides equally close',
      ({ viewportLeft, expectedIndex }) => {
        const viewport = setupViewport(testSlideOffsets, viewportLeft);

        const actualActiveSlideIndex = getActiveSlideIndex(viewport);

        expect(actualActiveSlideIndex).toBe(expectedIndex);
      },
    );

    it('returns index 0 when scrolling past the start of the only slide', () => {
      const singleSlideOffsets = [32];

      const viewport = setupViewport(singleSlideOffsets, 100);

      const actualActiveSlideIndex = getActiveSlideIndex(viewport);

      expect(actualActiveSlideIndex).toBe(0);
    });

    it('returns the last slide index when scrolling beyond a two-slide carousel', () => {
      const twoSlideOffsets = [32, 564];

      const viewport = setupViewport(twoSlideOffsets, 1064);

      const actualActiveSlideIndex = getActiveSlideIndex(viewport);

      expect(actualActiveSlideIndex).toBe(1);
    });

    it('returns index 0 when the viewport contains no slides', () => {
      const emptySlideOffsets: ReadonlyArray<number> = [];

      const viewport = setupViewport(emptySlideOffsets, 750);

      const actualActiveSlideIndex = getActiveSlideIndex(viewport);

      expect(actualActiveSlideIndex).toBe(0);
    });
  });
});
