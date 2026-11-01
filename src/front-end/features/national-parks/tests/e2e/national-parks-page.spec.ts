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
      await expect(
        page
          .getByRole('navigation', { name: 'Primary navigation' })
          .getByRole('link', { name: 'National Parks', exact: true }),
      ).toHaveAttribute('aria-current', 'page');
    });

    test('uses the keyboard to search by part of a park name and see matching cards', async ({
      page,
    }) => {
      const results = page.getByRole('region', {
        name: 'National park results',
      });

      const search = results.getByRole('searchbox', { name: 'Search parks' });

      await focusWithKeyboard(page, search);
      await expectKeyboardFocus(search);
      await search.pressSequentially('fores');

      await expect(results.getByRole('article')).toHaveCount(1);
      await expect(
        results.getByRole('heading', {
          level: 2,
          name: 'New Forest',
          exact: true,
        }),
      ).toBeVisible();
      await expect(
        results.getByRole('heading', { name: 'Lake District', exact: true }),
      ).not.toBeAttached();
    });
  });

  test.describe('empty search result test cases', () => {
    test('announces no matches and restores the parks when the search is cleared', async ({
      page,
    }) => {
      const results = page.getByRole('region', {
        name: 'National park results',
      });

      const search = results.getByRole('searchbox', { name: 'Search parks' });

      await search.fill('volcano');

      await expect(results.getByRole('article')).toHaveCount(0);
      await expect(results.getByRole('status')).toHaveText(
        'No national parks match “volcano”. Try another search.',
      );

      await search.clear();

      await expect(results.getByRole('status')).not.toBeAttached();
      await expect(results.getByRole('article')).toHaveCount(
        Object.keys(nationalParks).length,
      );
    });
  });
});
