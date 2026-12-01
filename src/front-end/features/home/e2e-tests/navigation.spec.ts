import { expect, test } from '@playwright/test';

import { navigationItems } from '../../../components/organisms/navigation-bar/navigationItems.ts';
import { mockWeatherData } from '../../../tests/e2e-tests/visual-regression.helpers.ts';

test.use({
  geolocation: { latitude: 53.35, longitude: -1.83 },
  permissions: ['geolocation'],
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
    await expect(splashHeading).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'National parks near you' }),
    ).toBeVisible();
    await expect(splashHeading).not.toBeAttached();
  });

  test('uses the navbar to visit Home, Map and National Parks', async ({
    page,
  }) => {
    await page.goto('/home');

    const navigation = page.getByRole('navigation', {
      name: 'Primary navigation',
    });

    for (const { label, destination } of navigationItems) {
      const link = navigation.getByRole('link', {
        name: label,
        exact: true,
      });
      await link.locator('[aria-hidden="true"]').click();
      await expect(page).toHaveURL(destination);
      await expect(link).toHaveAttribute('aria-current', 'page');
      await expect(page.getByRole('main')).toBeVisible();
    }
  });
});
