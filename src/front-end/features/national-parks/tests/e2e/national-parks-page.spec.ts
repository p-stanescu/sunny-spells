import { expect, test } from '@playwright/test';

import { nationalParks } from '../../../../../back-end/application/geo-location-data/national-parks/nationalParks.ts';
import {
  expectKeyboardFocus,
  focusWithKeyboard,
} from '../../../../tests/e2e/visual-regression.helpers.ts';

test.use({ serviceWorkers: 'block' });

test.beforeEach(async ({ page }) => {
  await page.goto('/national-parks');
});

test.describe('National Parks page user journeys', () => {
  test.describe('success test cases', () => {
    test('renders the page heading, search field and every national park', async ({
      page,
    }) => {
      const main = page.getByRole('main');

      const results = main.getByRole('region', {
        name: 'National park results',
      });

      const expectedParkNames = Object.values(nationalParks).map(
        ({ name }) => name,
      );

      await expect(
        main.getByRole('heading', {
          level: 1,
          name: 'National Parks',
          exact: true,
        }),
      ).toBeVisible();
      await expect(
        results.getByRole('searchbox', { name: 'Search parks' }),
      ).toBeVisible();
      await expect(results.getByRole('article')).toHaveCount(
        expectedParkNames.length,
      );
      for (const name of expectedParkNames) {
        await expect(
          results.getByRole('heading', { level: 2, name, exact: true }),
        ).toHaveCount(1);
      }
    });

    test('can focus the search field and enter text using the keyboard', async ({
      page,
    }) => {
      const results = page.getByRole('region', {
        name: 'National park results',
      });

      const search = results.getByRole('searchbox', { name: 'Search parks' });

      await focusWithKeyboard(page, search);
      await expectKeyboardFocus(search);
      await search.pressSequentially('fores');

      await expect(search).toHaveValue('fores');
    });
  });
});
