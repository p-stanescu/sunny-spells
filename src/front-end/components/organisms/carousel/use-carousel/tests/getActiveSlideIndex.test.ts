import { describe, expect, it } from 'vitest';

import { getActiveSlideIndex } from '../getActiveSlideIndex.ts';

describe('getActiveSlideIndex unit test cases', () => {
  const testSlideOffsets = [32, 564, 1096];

  const setupSlidesTrack = (
    slideOffsets: ReadonlyArray<number>,
    scrollLeft: number,
  ): HTMLDivElement => {
    const slidesTrack = document.createElement('div');

    // JSDOM does not calculate layout, so provide the slides' measured offsets.
    for (const offsetLeft of slideOffsets) {
      const slide = document.createElement('div');

      Object.defineProperty(slide, 'offsetLeft', { value: offsetLeft });
      slidesTrack.append(slide);
    }

    slidesTrack.scrollLeft = scrollLeft;

    return slidesTrack;
  };

  describe('success test case', () => {
    it.each([
      { scrollLeft: 0, expectedIndex: 0 },
      { scrollLeft: 532, expectedIndex: 1 },
      { scrollLeft: 1064, expectedIndex: 2 },
      { scrollLeft: 750, expectedIndex: 1 },
      { scrollLeft: 900, expectedIndex: 2 },
      { scrollLeft: -100, expectedIndex: 0 },
      { scrollLeft: 1200, expectedIndex: 2 },
    ])(
      'returns the nearest slide index $expectedIndex when scrolled by $scrollLeft pixels, accounting for the initial slide offset',
      ({ scrollLeft, expectedIndex }) => {
        const slidesTrack = setupSlidesTrack(testSlideOffsets, scrollLeft);

        const actualActiveSlideIndex = getActiveSlideIndex(slidesTrack);

        expect(actualActiveSlideIndex).toBe(expectedIndex);
      },
    );

    it.each([
      { scrollLeft: 266, expectedIndex: 1 },
      { scrollLeft: 798, expectedIndex: 2 },
    ])(
      'returns the later slide index $expectedIndex when scrolling $scrollLeft pixels places two slides equally close',
      ({ scrollLeft, expectedIndex }) => {
        const slidesTrack = setupSlidesTrack(testSlideOffsets, scrollLeft);

        const actualActiveSlideIndex = getActiveSlideIndex(slidesTrack);

        expect(actualActiveSlideIndex).toBe(expectedIndex);
      },
    );

    it('returns index 0 when scrolling past the start of the only slide', () => {
      const singleSlideOffsets = [32];

      const slidesTrack = setupSlidesTrack(singleSlideOffsets, 100);

      const actualActiveSlideIndex = getActiveSlideIndex(slidesTrack);

      expect(actualActiveSlideIndex).toBe(0);
    });

    it('returns the last slide index when scrolling beyond a two-slide carousel', () => {
      const twoSlideOffsets = [32, 564];

      const slidesTrack = setupSlidesTrack(twoSlideOffsets, 1064);

      const actualActiveSlideIndex = getActiveSlideIndex(slidesTrack);

      expect(actualActiveSlideIndex).toBe(1);
    });

    it('returns index 0 when the slides track contains no slides', () => {
      const emptySlideOffsets: ReadonlyArray<number> = [];

      const slidesTrack = setupSlidesTrack(emptySlideOffsets, 750);

      const actualActiveSlideIndex = getActiveSlideIndex(slidesTrack);

      expect(actualActiveSlideIndex).toBe(0);
    });
  });
});
