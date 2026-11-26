import { expect, test } from '@playwright/test';

import { nationalParks } from '../../../../back-end/application/geo-location-data/national-parks/nationalParks.ts';
import { focusWithKeyboard } from '../../../tests/e2e-tests/visual-regression.helpers.ts';

test.use({
  serviceWorkers: 'block',
  screenshot: 'off',
  trace: { mode: 'retain-on-failure', screenshots: false },
});

test.describe('National park gallery', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/national-parks');
    await page.evaluate(() => document.fonts.ready);
  });

  test('browses to the last park and returns to search using the keyboard', async ({
    page,
  }) => {
    const actualGallery = page.getByRole('region', {
      name: 'National park results',
    });

    const searchBox = actualGallery.getByRole('searchbox', {
      name: 'Search parks',
    });

    const actualLastParkHeading = actualGallery.getByRole('heading', {
      name: nationalParks.yorkshireDales.name,
      exact: true,
    });

    const testScrollDistance = await actualGallery.evaluate(
      (element) => element.scrollHeight,
    );

    await actualGallery.getByRole('article').first().hover();
    await page.mouse.wheel(0, testScrollDistance);
    await expect(actualLastParkHeading).toBeInViewport();
    await expect(searchBox).not.toBeInViewport();

    await focusWithKeyboard(page, searchBox);
    await expect(searchBox).toBeInViewport({ ratio: 1 });
    await page.keyboard.type(nationalParks.lakeDistrict.name);

    const actualMatchingParkHeading = actualGallery.getByRole('heading', {
      name: nationalParks.lakeDistrict.name,
      exact: true,
    });

    await expect(actualMatchingParkHeading).toBeInViewport();

    // Escape uses the browser's built-in clearing behaviour for search inputs.
    await page.keyboard.press('Escape');
    await expect(searchBox).toHaveValue('');
  });

  test.describe('touch navigation', () => {
    test.use({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
    });

    test('swipes through the gallery and back to tap the search field', async ({
      page,
    }) => {
      const actualGallery = page.getByRole('region', {
        name: 'National park results',
      });

      const searchBox = actualGallery.getByRole('searchbox', {
        name: 'Search parks',
      });

      const testSwipe = await actualGallery.evaluate((element) => {
        const { left, width } = element.getBoundingClientRect();

        return {
          x: left + width / 2,
          startY: window.innerHeight * 0.8,
          returnY: window.innerHeight * 0.2,
          distance: window.innerHeight * 0.6,
        };
      });

      const touchSession = await page.context().newCDPSession(page);

      try {
        await touchSession.send('Input.synthesizeScrollGesture', {
          x: testSwipe.x,
          y: testSwipe.startY,
          yDistance: -testSwipe.distance,
          gestureSourceType: 'touch',
          preventFling: true,
        });

        await expect(searchBox).not.toBeInViewport();

        await touchSession.send('Input.synthesizeScrollGesture', {
          x: testSwipe.x,
          y: testSwipe.returnY,
          yDistance: testSwipe.distance,
          gestureSourceType: 'touch',
          preventFling: true,
        });
      } finally {
        await touchSession.detach();
      }

      await expect(searchBox).toBeInViewport({ ratio: 1 });
      await searchBox.tap();
      await expect(searchBox).toBeFocused();
      await page.keyboard.type(nationalParks.lakeDistrict.name);

      const actualMatchingParkHeading = actualGallery.getByRole('heading', {
        name: nationalParks.lakeDistrict.name,
        exact: true,
      });

      await expect(actualMatchingParkHeading).toBeInViewport();
    });
  });
});
