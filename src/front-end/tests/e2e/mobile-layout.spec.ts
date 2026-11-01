import { expect, test } from '@playwright/test';

import { mapWeatherData } from '../../features/map/tests/e2e/map-page.fixture.ts';

for (const width of [320, 390, 430]) {
  test(`mobile navigation fits at ${width} px`, async ({ page, context }) => {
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
  });
}
