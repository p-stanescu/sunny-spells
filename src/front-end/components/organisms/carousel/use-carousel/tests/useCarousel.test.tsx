import '@testing-library/jest-dom/vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Carousel } from '../../Carousel.tsx';
import { carouselSlidesTrack } from '../../carousel.css.ts';

describe('useCarousel unit test cases', () => {
  const testSlideOffsets = [32, 564, 1096];

  const expectedInitialSelectorName = 'Show slide 1';

  const expectedScrollOptions: ScrollIntoViewOptions = {
    block: 'nearest',
    inline: 'start',
  };

  const setupCarousel = (
    slideOffsets: ReadonlyArray<number> = testSlideOffsets,
  ) => {
    const user = userEvent.setup();

    const { container } = render(
      <Carousel label="Test slides">
        {slideOffsets.map((offset) => (
          <p key={offset}>Content at {offset}</p>
        ))}
      </Carousel>,
    );

    // The scroll container has no accessible role; use its real style class.
    const actualSlidesTrack = container.querySelector<HTMLDivElement>(
      `.${carouselSlidesTrack}`,
    );

    if (actualSlidesTrack === null) {
      throw new Error('The carousel slides track was not rendered');
    }

    const actualSlides = screen.queryAllByRole('group', {
      name: /^\d+ of \d+$/,
    });

    // JSDOM does not calculate layout or implement scrolling.
    actualSlides.forEach((slide, index) => {
      Object.defineProperty(slide, 'offsetLeft', {
        value: slideOffsets[index],
      });
      slide.scrollIntoView = vi.fn<HTMLElement['scrollIntoView']>();
    });

    return { user, actualSlidesTrack, actualSlides };
  };

  describe('success test cases', () => {
    it('should mark the first slide as current initially', () => {
      setupCarousel();

      const actualCurrentSelector = screen.getByRole('button', {
        current: true,
      });

      expect(actualCurrentSelector).toHaveAccessibleName(
        expectedInitialSelectorName,
      );
    });

    it('should scroll to the selected slide and update its selector only after scrolling', async () => {
      const { user, actualSlidesTrack, actualSlides } = setupCarousel();

      const testSlideIndex = 2;

      const testScrollLeft = 1064;

      const expectedCurrentSelectorName = 'Show slide 3';

      const testSlideSelector = screen.getByRole('button', {
        name: expectedCurrentSelectorName,
      });

      await user.click(testSlideSelector);

      const actualScrollIntoView = actualSlides[testSlideIndex].scrollIntoView;

      const actualCurrentSelectorBeforeScroll = screen.getByRole('button', {
        current: true,
      });

      expect(actualScrollIntoView).toHaveBeenCalledWith(expectedScrollOptions);
      expect(actualCurrentSelectorBeforeScroll).toHaveAccessibleName(
        expectedInitialSelectorName,
      );

      fireEvent.scroll(actualSlidesTrack, {
        target: { scrollLeft: testScrollLeft },
      });

      const actualCurrentSelectorAfterScroll = screen.getByRole('button', {
        current: true,
      });

      expect(actualCurrentSelectorAfterScroll).toHaveAccessibleName(
        expectedCurrentSelectorName,
      );
    });

    it('should update the nearest slide while scrolling forward and back across gaps', () => {
      const { actualSlidesTrack } = setupCarousel();

      const testForwardScrollLeft = 750;

      const testReturnScrollLeft = 0;

      const expectedForwardSelectorName = 'Show slide 2';

      fireEvent.scroll(actualSlidesTrack, {
        target: { scrollLeft: testForwardScrollLeft },
      });

      const actualForwardSelector = screen.getByRole('button', {
        current: true,
      });

      expect(actualForwardSelector).toHaveAccessibleName(
        expectedForwardSelectorName,
      );

      fireEvent.scroll(actualSlidesTrack, {
        target: { scrollLeft: testReturnScrollLeft },
      });

      const actualReturnSelector = screen.getByRole('button', {
        current: true,
      });

      expect(actualReturnSelector).toHaveAccessibleName(
        expectedInitialSelectorName,
      );
    });

    const slideCountTestCases = [
      {
        description: 'one slide',
        testSlideOffsets: [32],
        testScrollLeft: 0,
        expectedSelectorCount: 1,
        expectedCurrentSelectorName: 'Show slide 1',
      },
      {
        description: 'two slides',
        testSlideOffsets: [32, 564],
        testScrollLeft: 532,
        expectedSelectorCount: 2,
        expectedCurrentSelectorName: 'Show slide 2',
      },
      {
        description: 'five slides',
        testSlideOffsets: [32, 564, 1096, 1628, 2160],
        testScrollLeft: 2128,
        expectedSelectorCount: 5,
        expectedCurrentSelectorName: 'Show slide 5',
      },
    ];

    it.each(slideCountTestCases)(
      'should keep the current selector valid when there is $description',
      ({
        testSlideOffsets,
        testScrollLeft,
        expectedSelectorCount,
        expectedCurrentSelectorName,
      }) => {
        const { actualSlidesTrack } = setupCarousel(testSlideOffsets);

        fireEvent.scroll(actualSlidesTrack, {
          target: { scrollLeft: testScrollLeft },
        });

        const actualSelectors = screen.getAllByRole('button', {
          name: /^Show slide/,
        });

        const actualCurrentSelector = screen.getByRole('button', {
          current: true,
        });

        expect(actualSelectors).toHaveLength(expectedSelectorCount);
        expect(actualCurrentSelector).toHaveAccessibleName(
          expectedCurrentSelectorName,
        );
      },
    );
  });

  describe('failure test cases', () => {
    it('should handle a scroll event without offering selectors when there are no slides', () => {
      const emptySlideOffsets: ReadonlyArray<number> = [];

      const testScrollLeft = 750;

      const expectedSelectorCount = 0;

      const { actualSlidesTrack } = setupCarousel(emptySlideOffsets);

      fireEvent.scroll(actualSlidesTrack, {
        target: { scrollLeft: testScrollLeft },
      });

      const actualSelectors = screen.queryAllByRole('button', {
        name: /^Show slide/,
      });

      expect(actualSelectors).toHaveLength(expectedSelectorCount);
    });
  });
});
