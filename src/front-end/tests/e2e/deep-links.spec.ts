import { expect, test } from '@playwright/test';

import { mockWeatherData } from './visual-regression.helpers.ts';

test.use({
  geolocation: { latitude: 53.35, longitude: -1.83 },
  permissions: ['geolocation'],
  serviceWorkers: 'block',
});

test.describe('Deep link success test cases', () => {
  test.beforeEach(async ({ page }, testInfo) => {
    test.skip(
      testInfo.config.webServer?.command.includes('wrangler pages dev') !==
        true,
      'Hosting redirects must be tested with Cloudflare Pages, not Vite.',
    );

    await mockWeatherData(page);
  });

  const destinations = [
    { path: '/home', label: 'Home', content: 'main h2' },
    { path: '/map', label: 'Map', content: '.maplibregl-canvas' },
    {
      path: '/national-parks',
      label: 'National Parks',
      content: 'main h1',
    },
  ];

  for (const destination of destinations) {
    test(`opens ${destination.path} directly and after a refresh without redirecting`, async ({
      page,
    }) => {
      const deepLink = `${destination.path}?source=shared-link#content`;

      const response = await page.goto(deepLink);

      expect(response?.status()).toBe(200);
      expect(response?.request().redirectedFrom()).toBeNull();
      await expect(page).toHaveURL(deepLink);
      await expect(page.locator(destination.content)).toBeVisible();
      await expect(
        page.getByRole('link', { name: destination.label, exact: true }),
      ).toHaveAttribute('aria-current', 'page');

      const refreshedResponse = await page.reload();

      expect(refreshedResponse?.status()).toBe(200);
      expect(refreshedResponse?.request().redirectedFrom()).toBeNull();
      await expect(page).toHaveURL(deepLink);
      await expect(page.locator(destination.content)).toBeVisible();
    });
  }
});
