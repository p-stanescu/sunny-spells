import { expect, test } from '@playwright/test';

import { mockMapWeatherData } from '../test-helpers/mockMapWeatherData.ts';

test.use({
  geolocation: { latitude: 53.35, longitude: -1.83 },
  permissions: ['geolocation'],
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
      await mockMapWeatherData(page);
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
      expect(mapBounds!.width).toBe(viewport.width);
      expect(mapBounds!.height).toBe(viewport.height);
      const attribution = page.locator('.maplibregl-ctrl-attrib');
      await expect(attribution).toBeVisible();
      const attributionBounds = await attribution.boundingBox();
      expect(attributionBounds!.y).toBeLessThanOrEqual(10);
      expect(attributionBounds!.x).toBeGreaterThanOrEqual(0);
      expect(
        attributionBounds!.x + attributionBounds!.width,
      ).toBeLessThanOrEqual(viewport.width);
      expect(
        await content.evaluate(
          (element) => element.scrollHeight - element.clientHeight,
        ),
      ).toBeLessThanOrEqual(1);
    });
  });
}
