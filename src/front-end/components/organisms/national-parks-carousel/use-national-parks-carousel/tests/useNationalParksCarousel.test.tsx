import '@testing-library/jest-dom/vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import type { NationalParksCarouselProps } from '../../types/nationalParksCarouselTypes.ts';
import { weatherData as fixtureWeatherData } from '../../../../../weather-data/weather-data-cache/tests/weatherDataCacheFixture.ts';
import { NationalParksCarousel } from '../../NationalParksCarousel.tsx';
import { viewport as carouselViewportClassName } from '../../nationalParksCarousel.css.ts';

describe('useNationalParksCarousel unit test cases', () => {
  const testSlideOffsets = [32, 564, 1096];

  const testUserCoordinate =
    fixtureWeatherData.nationalParks.southDowns.points[0].coordinate;

  const expectedInitialSelectorName = 'Show slide 1';

  const expectedScrollOptions: ScrollIntoViewOptions = {
    block: 'nearest',
    inline: 'start',
  };

  const setupNationalParksCarousel = (
    slideOffsets: ReadonlyArray<number> = testSlideOffsets,
  ) => {
    const user = userEvent.setup();

    const testWeatherData: NationalParksCarouselProps['weatherData'] =
      structuredClone(fixtureWeatherData);

    for (const nationalPark of Object.values(testWeatherData.nationalParks)) {
      nationalPark.points = [];
    }

    testWeatherData.nationalParks.southDowns.points =
      fixtureWeatherData.nationalParks.southDowns.points.slice(
        0,
        slideOffsets.length,
      );

    const { container } = render(
      <NationalParksCarousel
        className=""
        userCoordinate={testUserCoordinate}
        weatherData={testWeatherData}
      />,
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
      setupNationalParksCarousel();

      const actualCurrentSelector = screen.getByRole('button', {
        current: true,
      });

      expect(actualCurrentSelector).toHaveAccessibleName(
        expectedInitialSelectorName,
      );
    });

    it('should scroll to the selected slide and update its selector only after scrolling', async () => {
      const { user, actualViewport, actualSlides } =
        setupNationalParksCarousel();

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
      const { actualViewport } = setupNationalParksCarousel();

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

    const fewerSlidesTestCases = [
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
    ];

    it.each(fewerSlidesTestCases)(
      'should keep the current selector valid when there is $description',
      ({
        testSlideOffsets,
        testScrollLeft,
        expectedSelectorCount,
        expectedCurrentSelectorName,
      }) => {
        const { actualViewport } = setupNationalParksCarousel(testSlideOffsets);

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
    it('should handle a scroll event without offering selectors when there are no locations', () => {
      const emptySlideOffsets: ReadonlyArray<number> = [];

      const testScrollLeft = 750;

      const expectedSelectorCount = 0;

      const { actualViewport } = setupNationalParksCarousel(emptySlideOffsets);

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
        const { actualViewport } = setupNationalParksCarousel();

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
