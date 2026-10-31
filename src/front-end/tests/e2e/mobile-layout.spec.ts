import { expect, test, type Page } from '@playwright/test';

import { mapWeatherData } from '../../features/map/tests/e2e/map-page.fixture.ts';

for (const width of [320, 390, 430]) {
  test(`mobile content fits at ${width} px`, async ({ page, context }) => {
    await page.setViewportSize({ width, height: 932 });
    await context.grantPermissions(['geolocation']);
    await context.setGeolocation({ latitude: 53.35, longitude: -1.83 });
    await page.route('**/r2-signed-url?asset=weather-data-cache', (route) =>
      route.fulfill({
        json: {
          url: '/test-weather-cache',
          expiresAt: '2026-08-17T18:00:00.000Z',
        },
      }),
    );
    await page.route('**/test-weather-cache', (route) =>
      route.fulfill({ json: mapWeatherData }),
    );
    await page.goto('/home');
    const card = page.locator('article').first();
    await expect(card.getByRole('heading')).toBeVisible();
    await expect(card.locator('dl')).toHaveCount(0);
    await expect(card.getByText('Overcast')).toHaveCount(0);

    const navigation = page.getByRole('navigation', {
      name: 'Primary navigation',
    });

    const navigationBounds = await navigation.boundingBox();
    // Allow the National Parks label to wrap onto two lines on narrow screens.
    expect(navigationBounds?.height).toBeLessThanOrEqual(100);
    for (const link of await navigation.getByRole('link').all()) {
      const bounds = await link.boundingBox();
      expect(bounds?.height).toBeGreaterThanOrEqual(44);
      expect(
        await link.evaluate(
          (element) => element.scrollWidth <= element.clientWidth,
        ),
      ).toBe(true);
    }
    await page.screenshot({
      path: `/tmp/sunny-spells-home-${width}.png`,
      fullPage: true,
    });
    await navigation.getByRole('link', { name: 'National Parks' }).click();
    await expect(
      page.getByRole('heading', { name: 'National Parks', exact: true }),
    ).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await page.screenshot({ path: `/tmp/sunny-spells-parks-${width}.png` });
    await checkMapLayout(page);
  });
}

async function checkMapLayout(page: Page): Promise<void> {
  await page
    .getByRole('navigation')
    .getByRole('link', { name: 'Map', exact: true })
    .click();
  await expect(page.locator('.maplibregl-canvas')).toBeVisible();
  const control = page.locator('.maplibregl-ctrl-group button').first();
  await expect(control).toBeVisible();
  const controlBounds = await control.boundingBox();
  expect(controlBounds?.height).toBeCloseTo(28, 1);
  const mapBounds = await page.locator('.maplibregl-canvas').boundingBox();
  expect(mapBounds).not.toBeNull();
  const navigationBounds = await page.getByRole('navigation').boundingBox();
  expect(navigationBounds).not.toBeNull();
  if (mapBounds && navigationBounds) {
    expect(mapBounds.y + mapBounds.height).toBeLessThanOrEqual(
      navigationBounds.y,
    );
  }
}
