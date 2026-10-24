import { expect, test } from '@playwright/test';

import {
  expectKeyboardFocus,
  expectNoHorizontalOverflow,
  expectSlideAligned,
  focusWithKeyboard,
  mockWeatherData,
  preparePageForScreenshot,
} from './visual-regression.helpers.ts';

// DOM screenshots are deterministic; keep the existing, looser map tolerance
// separate because its canvas uses external tiles and collision placement.
test.use({
  geolocation: { latitude: 53.35, longitude: -1.83 },
  permissions: ['geolocation'],
  colorScheme: 'light',
  serviceWorkers: 'block',
});
test.beforeEach(async ({ page }) => {
  await mockWeatherData(page);
});

const viewports = [
  { name: 'desktop', width: 1280, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
  { name: 'narrow-mobile', width: 320, height: 700 },
  { name: 'landscape', width: 844, height: 390 },
];

for (const { name, width, height } of viewports) {
  test.describe(name, () => {
    test.use({ viewport: { width, height } });

    test('preserves the home page and populated carousel appearance', async ({
      page,
    }) => {
      await page.goto('/home');
      const carousel = page.getByRole('region', {
        name: 'Nearby national park locations',
      });
      await expect(carousel.locator('article')).toHaveCount(3);
      await preparePageForScreenshot(page);
      await expectNoHorizontalOverflow(page);
      await expect(page).toHaveScreenshot(`home-${name}.png`, {
        fullPage: true,
        maxDiffPixelRatio: 0,
        threshold: 0.1,
      });
    });

    test('preserves the gallery, filtered results, and empty search appearance', async ({
      page,
    }) => {
      await page.goto('/national-parks');
      await expect(page.locator('article')).toHaveCount(15);
      await preparePageForScreenshot(page);
      await expectNoHorizontalOverflow(page);
      await expect(page).toHaveScreenshot(`parks-${name}.png`, {
        fullPage: true,
        maxDiffPixelRatio: 0,
        threshold: 0.1,
      });

      await page
        .getByRole('main')
        .locator('..')
        .evaluate((element) => {
          element.scrollTop = element.scrollHeight;
        });
      await expect(page).toHaveScreenshot(`parks-bottom-${name}.png`, {
        maxDiffPixelRatio: 0,
        threshold: 0.1,
      });
      await page
        .getByRole('main')
        .locator('..')
        .evaluate((element) => {
          element.scrollTop = 0;
        });

      const search = page.getByRole('searchbox', { name: 'Search parks' });
      await focusWithKeyboard(page, search);
      await expectKeyboardFocus(search);
      await search.fill('Lake District');
      await expect(page.locator('article')).toHaveCount(1);
      await expect(page).toHaveScreenshot(`parks-filtered-${name}.png`, {
        fullPage: true,
        maxDiffPixelRatio: 0,
        threshold: 0.1,
      });

      await search.fill('no-matching-park');
      await expect(page.getByRole('status')).toContainText(
        'No national parks match',
      );
      await expect(page.locator('article')).toHaveCount(0);
      await page
        .getByRole('main')
        .locator('..')
        .evaluate((element) => {
          element.scrollTop = 0;
        });
      await expect(page).toHaveScreenshot(`parks-empty-${name}.png`, {
        fullPage: true,
        maxDiffPixelRatio: 0,
        threshold: 0.1,
      });
    });

    test('preserves the loading and weather-error appearance', async ({
      page,
    }) => {
      let finishRequest = (): void => {};
      const requestCanFinish = new Promise<void>((resolve) => {
        finishRequest = resolve;
      });
      await page.route('**/visual-test-weather-cache', async (route) => {
        await requestCanFinish;
        await route.fulfill({
          status: 500,
          json: { error: 'Weather unavailable' },
        });
      });
      await page.goto('/home');
      await expect(
        page.getByRole('status', { name: 'Loading nearby parks' }),
      ).toBeVisible();
      await preparePageForScreenshot(page);
      await page
        .getByRole('status', { name: 'Loading nearby parks' })
        .scrollIntoViewIfNeeded();
      try {
        await expect(page).toHaveScreenshot(`home-loading-${name}.png`, {
          fullPage: true,
          maxDiffPixelRatio: 0,
          threshold: 0.1,
        });
      } finally {
        finishRequest();
      }
      await expect(
        page.getByRole('alert', { name: 'Nearby parks are unavailable' }),
      ).toBeVisible();
      await page
        .getByRole('alert', { name: 'Nearby parks are unavailable' })
        .scrollIntoViewIfNeeded();
      await expect(page).toHaveScreenshot(`home-error-${name}.png`, {
        fullPage: true,
        maxDiffPixelRatio: 0,
        threshold: 0.1,
      });
    });

    test('preserves the location-permission guidance appearance', async ({
      page,
    }) => {
      // Simulate a denied request explicitly rather than depending on browser
      // prompts or the developer machine's OS location settings.
      await page.addInitScript(() => {
        navigator.geolocation.getCurrentPosition = (_success, error): void => {
          error?.({
            code: 1,
            message: 'Permission denied',
            PERMISSION_DENIED: 1,
            POSITION_UNAVAILABLE: 2,
            TIMEOUT: 3,
          });
        };
      });
      await page.goto('/home');
      await expect(
        page.getByRole('alert', { name: 'Location access is off' }),
      ).toBeVisible();
      await preparePageForScreenshot(page);
      await page
        .getByRole('alert', { name: 'Location access is off' })
        .scrollIntoViewIfNeeded();
      await expect(page).toHaveScreenshot(`home-location-denied-${name}.png`, {
        fullPage: true,
        maxDiffPixelRatio: 0,
        threshold: 0.1,
      });
    });

    test('preserves splash artwork and typography before the fade', async ({
      page,
    }) => {
      // Pause JS timers before navigation so the splash cannot disappear
      // while images load or Playwright obtains a stable screenshot.
      await page.clock.install({ time: new Date('2026-10-21T12:00:00Z') });
      await page.clock.pauseAt(new Date('2026-10-21T12:00:01Z'));
      await page.goto('/');
      await expect(
        page.getByRole('heading', { name: 'Sunny spells' }),
      ).toBeVisible();
      await preparePageForScreenshot(page);
      await expect(page).toHaveScreenshot(`splash-${name}.png`, {
        maxDiffPixelRatio: 0,
        threshold: 0.1,
      });
    });

    test('keeps carousel slides aligned after keyboard navigation', async ({
      page,
    }) => {
      await page.goto('/home');
      const carousel = page.getByRole('region', {
        name: 'Nearby national park locations',
      });
      await expect(carousel.locator('article')).toHaveCount(3);
      await preparePageForScreenshot(page);
      const firstDot = page.getByRole('button', { name: 'Show slide 1' });
      await focusWithKeyboard(page, firstDot);
      await expectKeyboardFocus(firstDot);
      await page.keyboard.press('Tab');
      const secondDot = page.getByRole('button', { name: 'Show slide 2' });
      await expectKeyboardFocus(secondDot);
      await page.keyboard.press('Enter');
      await expect(secondDot).toHaveAttribute('aria-current', 'true');
      await expectSlideAligned(carousel.getByRole('group', { name: '2 of 3' }));
      await expect(carousel).toHaveScreenshot(
        `carousel-second-slide-${name}.png`,
        {
          maxDiffPixelRatio: 0,
          threshold: 0.1,
        },
      );
    });
  });
}
