import { expect, test } from '@playwright/test';

import { mockWeatherData } from '../../../tests/e2e-tests/visual-regression.helpers.ts';

test.use({
  screenshot: 'off',
  trace: { mode: 'retain-on-failure', screenshots: false },
  geolocation: { latitude: 53.35, longitude: -1.83 },
  permissions: ['geolocation'],
  serviceWorkers: 'block',
});

test.beforeEach(async ({ page }) => {
  await mockWeatherData(page);
});

test.describe('Home navigation', () => {
  test('arrives through the splash screen before it fades away', async ({
    page,
  }) => {
    await page.goto('/');

    const splashHeading = page.getByRole('heading', { name: 'Sunny spells' });

    await expect(page).toHaveURL('/home');
    await expect(splashHeading).toHaveCount(1);
    await expect(splashHeading).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'National parks near you' }),
    ).toBeVisible();
    await expect(splashHeading).not.toBeAttached({ timeout: 5_000 });
  });

  test('use navbar to visit National Parks, Map and Home screen', async ({
    page,
  }) => {
    await page.goto('/home');

    const navigation = page.getByRole('navigation', {
      name: 'Primary navigation',
    });
    await expect(navigation).toBeVisible();
    await expect(
      navigation.getByRole('link', { name: 'Home', exact: true }),
    ).toHaveAttribute('aria-current', 'page');

    for (const destination of [
      { label: 'National Parks', path: '/national-parks' },
      { label: 'Map', path: '/map' },
      { label: 'Home', path: '/home' },
    ]) {
      const link = navigation.getByRole('link', {
        name: destination.label,
        exact: true,
      });
      await link.locator('[aria-hidden="true"]').click();
      await expect(page).toHaveURL(destination.path);
      await expect(link).toHaveAttribute('aria-current', 'page');
      await expect(page.getByRole('main')).toBeVisible();
    }
    await expect(
      page.getByRole('region', { name: 'Nearby national park locations' }),
    ).toBeVisible();
  });
});
