import { expect, test } from '@playwright/test';

import {
  expectKeyboardFocus,
  expectNoHorizontalOverflow,
  focusWithKeyboard,
  mockWeatherData,
  preparePageForScreenshot,
} from '../../../app/tests/e2e/visual-regression.helpers.ts';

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
  });
}
