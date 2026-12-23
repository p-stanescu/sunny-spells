import { expect, test } from '@playwright/test';

import { mockMapWeatherData } from '../../../map/e2e-tests/test-helpers/mockMapWeatherData.ts';

test.use({
  geolocation: { latitude: 53.35, longitude: -1.83 },
  permissions: ['geolocation'],
});

test.beforeEach(({ page }) => mockMapWeatherData(page));

test.describe('Home navigation', () => {
  test('arrives through the splash screen before it fades away', async ({
    page,
  }) => {
    await page.goto('/');

    const splashHeading = page.getByRole('heading', { name: 'Sunny spells' });

    await expect(page).toHaveURL('/home');
    await expect(splashHeading).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'National parks near you' }),
    ).toBeVisible();
    await expect(splashHeading).not.toBeAttached();
  });

  test('visits Map and National Parks, then returns Home using the navbar', async ({
    page,
  }) => {
    await page.goto('/home');

    const navigation = page.getByRole('navigation', {
      name: 'Primary navigation',
    });

    const destinations = [
      { name: 'Map', url: '/map' },
      { name: 'National Parks', url: '/national-parks' },
      { name: 'Home', url: '/home' },
    ];

    for (const { name, url } of destinations) {
      const link = navigation.getByRole('link', { name, exact: true });
      await link.click();
      await expect(page).toHaveURL(url);
      await expect(link).toHaveAttribute('aria-current', 'page');
      await expect(page.getByRole('main')).toBeVisible();
    }
  });
});
