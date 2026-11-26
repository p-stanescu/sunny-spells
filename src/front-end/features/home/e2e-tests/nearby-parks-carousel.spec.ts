import { expect, test } from '@playwright/test';

import {
  expectSlideAligned,
  focusWithKeyboard,
  mockWeatherData,
} from '../../../tests/e2e-tests/visual-regression.helpers.ts';

test.use({
  screenshot: 'off',
  trace: { mode: 'retain-on-failure', screenshots: false },
});

test.describe('Nearby parks carousel', () => {
  const expectedCarouselName = 'Nearby national park locations';

  test.use({
    geolocation: { latitude: 53.35, longitude: -1.83 },
    permissions: ['geolocation'],
    serviceWorkers: 'block',
  });

  test.beforeEach(async ({ page }) => {
    await mockWeatherData(page);
    await page.goto('/home');
    await page.evaluate(() => document.fonts.ready);
  });

  test('browses forwards and backwards by scrolling', async ({ page }) => {
    const actualCarousel = page.getByRole('region', {
      name: expectedCarouselName,
    });

    const actualFirstSlide = actualCarousel.getByRole('group', {
      name: '1 of 3',
    });

    const actualSecondSlide = actualCarousel.getByRole('group', {
      name: '2 of 3',
    });

    await expectSlideAligned(actualFirstSlide);
    await actualFirstSlide.hover();

    const testScrollDistance = await actualFirstSlide.evaluate(
      (element) => element.getBoundingClientRect().width,
    );

    await page.mouse.wheel(testScrollDistance, 0);
    await expectSlideAligned(actualSecondSlide);

    await page.mouse.wheel(-testScrollDistance, 0);
    await expectSlideAligned(actualFirstSlide);
  });

  test('brings the selected park into view using only the keyboard', async ({
    page,
  }) => {
    const actualCarousel = page.getByRole('region', {
      name: expectedCarouselName,
    });

    const actualFirstSelector = actualCarousel.getByRole('button', {
      name: 'Show slide 1',
    });

    const actualThirdSelector = actualCarousel.getByRole('button', {
      name: 'Show slide 3',
    });

    const actualThirdSlide = actualCarousel.getByRole('group', {
      name: '3 of 3',
    });

    await expect(actualFirstSelector).toBeVisible();
    await focusWithKeyboard(page, actualFirstSelector);
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await expect(actualThirdSelector).toBeFocused();
    await page.keyboard.press('Enter');
    await expectSlideAligned(actualThirdSlide);
  });

  test.describe('touch navigation', () => {
    test.use({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
    });

    test('brings a park into view by tapping its selector', async ({
      page,
    }) => {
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
      await expectSlideAligned(actualFirstSlide);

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
      await expectSlideAligned(actualFirstSlide);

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
      } finally {
        await touchSession.detach();
      }

      await expectSlideAligned(actualFirstSlide);
    });
  });
});
