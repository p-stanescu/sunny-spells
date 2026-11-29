import '@testing-library/jest-dom/vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Carousel } from '../../Carousel.tsx';
import { viewport as carouselViewportClassName } from '../../carousel.css.ts';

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
      <Carousel className="" label="Test slides">
        {slideOffsets.map((offset) => (
          <p key={offset}>Content at {offset}</p>
        ))}
      </Carousel>,
    );

    // The scroll container has no accessible role; use its real style class.
    const actualViewport = container.querySelector<HTMLDivElement>(
      `.${carouselViewportClassName}`,
    );

    if (actualViewport === null) {
      throw new Error('The carousel viewport was not rendered');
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

    return { user, actualViewport, actualSlides };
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
      const { user, actualViewport, actualSlides } = setupCarousel();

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

      fireEvent.scroll(actualViewport, {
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
      const { actualViewport } = setupCarousel();

      const testForwardScrollLeft = 750;

      const testReturnScrollLeft = 0;

      const expectedForwardSelectorName = 'Show slide 2';

      fireEvent.scroll(actualViewport, {
        target: { scrollLeft: testForwardScrollLeft },
      });

      const actualForwardSelector = screen.getByRole('button', {
        current: true,
      });

      expect(actualForwardSelector).toHaveAccessibleName(
        expectedForwardSelectorName,
      );

      fireEvent.scroll(actualViewport, {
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
        const { actualViewport } = setupCarousel(testSlideOffsets);

        fireEvent.scroll(actualViewport, {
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

      const { actualViewport } = setupCarousel(emptySlideOffsets);

      fireEvent.scroll(actualViewport, {
        target: { scrollLeft: testScrollLeft },
      });

      const actualSelectors = screen.queryAllByRole('button', {
        name: /^Show slide/,
      });

      expect(actualSelectors).toHaveLength(expectedSelectorCount);
    });

    const overscrollTestCases = [
      {
        description: 'before the first slide',
        testScrollLeft: -100,
        expectedCurrentSelectorName: 'Show slide 1',
      },
      {
        description: 'after the last slide',
        testScrollLeft: 1200,
        expectedCurrentSelectorName: 'Show slide 3',
      },
    ];

    it.each(overscrollTestCases)(
      'should keep the current selector within the available slides when scrolling $description',
      ({ testScrollLeft, expectedCurrentSelectorName }) => {
        const { actualViewport } = setupCarousel();

        const testInitialScrollLeft = 532;

        fireEvent.scroll(actualViewport, {
          target: { scrollLeft: testInitialScrollLeft },
        });
        fireEvent.scroll(actualViewport, {
          target: { scrollLeft: testScrollLeft },
        });

        const actualCurrentSelector = screen.getByRole('button', {
          current: true,
        });

        expect(actualCurrentSelector).toHaveAccessibleName(
          expectedCurrentSelectorName,
        );
      },
    );
  });
});
