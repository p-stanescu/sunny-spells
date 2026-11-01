import { expect, test } from '@playwright/test';

import {
  mockWeatherData,
  preparePageForScreenshot,
} from './visual-regression.helpers.ts';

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
  });
}
