import { expect, test } from '@playwright/test';

import { mockWeatherData } from '../../../../tests/e2e-tests/visual-regression.helpers.ts';

test.use({
  geolocation: { latitude: 53.35, longitude: -1.83 },
  permissions: ['geolocation'],
  serviceWorkers: 'block',
});

for (const viewport of [
  { width: 1280, height: 900 },
  { width: 390, height: 700 },
  { width: 844, height: 390 },
  { width: 601, height: 900 },
]) {
  test.describe(`AppLayout at ${viewport.width} by ${viewport.height}`, () => {
    test.beforeEach(async ({ page }) => {
      await page.setViewportSize(viewport);
      await mockWeatherData(page);
    });

    test('fills the content area with the map without scrolling', async ({
      page,
    }) => {
      await page.goto('/map');
      const main = page.getByRole('main');

      const content = main.locator('..');

      const map = page.getByLabel('Interactive map of UK national parks', {
        exact: true,
      });

      await expect(map).toBeVisible();
      const contentBounds = await content.boundingBox();

      const mapBounds = await map.boundingBox();

      expect(contentBounds).not.toBeNull();
      expect(mapBounds).not.toBeNull();
      expect(mapBounds!.width).toBeCloseTo(contentBounds!.width, 0);
      expect(mapBounds!.height).toBeCloseTo(contentBounds!.height, 0);
      expect(
        await content.evaluate(
          (element) => element.scrollHeight - element.clientHeight,
        ),
      ).toBeLessThanOrEqual(1);
    });
  });
}
