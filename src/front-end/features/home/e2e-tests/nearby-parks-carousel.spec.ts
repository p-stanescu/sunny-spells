import { test } from '@playwright/test';

import {
  expectSlideAligned,
  mockWeatherData,
} from '../../../tests/e2e-tests/visual-regression.helpers.ts';

test.describe('Nearby parks carousel', () => {
  const expectedCarouselName = 'Nearby national park locations';

  test.use({
    hasTouch: true,
    geolocation: { latitude: 53.35, longitude: -1.83 },
    permissions: ['geolocation'],
  });

  test.beforeEach(async ({ page }) => {
    await mockWeatherData(page);
    await page.goto('/home');
  });

  test('brings a park into view by tapping its selector', async ({ page }) => {
    const actualCarousel = page.getByRole('region', {
      name: expectedCarouselName,
    });

    const actualSecondSlide = actualCarousel.getByRole('group', {
      name: '2 of 3',
    });

    await actualCarousel.getByRole('button', { name: 'Show slide 2' }).tap();
    await expectSlideAligned(actualSecondSlide);
  });

  test('swipes left to bring the next park into view', async ({ page }) => {
    const actualCarousel = page.getByRole('region', {
      name: expectedCarouselName,
    });

    const actualFirstSlide = actualCarousel.getByRole('group', {
      name: '1 of 3',
    });

    const actualSecondSlide = actualCarousel.getByRole('group', {
      name: '2 of 3',
    });

    await actualFirstSlide.scrollIntoViewIfNeeded();

    const testSwipe = await actualFirstSlide.evaluate((element) => {
      const { left, top, width, height } = element.getBoundingClientRect();

      return {
        x: left + width * 0.85,
        y: top + height / 2,
        xDistance: -width * 0.7,
      };
    });

    const touchSession = await page.context().newCDPSession(page);

    /*
      Send touch input through Chromium so native scrolling and CSS snapping run.
      A deliberate drag without a fling should settle on the next card.
      */
    try {
      await touchSession.send('Input.synthesizeScrollGesture', {
        ...testSwipe,
        gestureSourceType: 'touch',
        speed: 500,
        preventFling: true,
      });
    } finally {
      await touchSession.detach();
    }

    await expectSlideAligned(actualSecondSlide);
  });

  test('flings rapidly across the cards in both directions', async ({
    page,
  }) => {
    const actualCarousel = page.getByRole('region', {
      name: expectedCarouselName,
    });

    const actualFirstSlide = actualCarousel.getByRole('group', {
      name: '1 of 3',
    });

    const actualLastSlide = actualCarousel.getByRole('group', {
      name: '3 of 3',
    });

    await actualFirstSlide.scrollIntoViewIfNeeded();

    const testFling = await actualFirstSlide.evaluate((element) => {
      const { left, top, width, height } = element.getBoundingClientRect();

      return {
        startX: left + width * 0.85,
        returnX: left + width * 0.15,
        y: top + height / 2,
        distance: width * 0.7,
      };
    });

    const touchSession = await page.context().newCDPSession(page);

    /*
      Three fast flicks in each direction, with momentum enabled and only 50 ms
      between gestures. Do not wait for individual cards to snap between flicks.
      */
    try {
      await touchSession.send('Input.synthesizeScrollGesture', {
        x: testFling.startX,
        y: testFling.y,
        xDistance: -testFling.distance,
        gestureSourceType: 'touch',
        speed: 2_000,
        preventFling: false,
        repeatCount: 2,
        repeatDelayMs: 50,
      });

      await expectSlideAligned(actualLastSlide);

      await touchSession.send('Input.synthesizeScrollGesture', {
        x: testFling.returnX,
        y: testFling.y,
        xDistance: testFling.distance,
        gestureSourceType: 'touch',
        speed: 2_000,
        preventFling: false,
        repeatCount: 2,
        repeatDelayMs: 50,
      });

      await expectSlideAligned(actualFirstSlide);
    } finally {
      await touchSession.detach();
    }
  });
});
