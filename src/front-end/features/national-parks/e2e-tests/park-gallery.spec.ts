import { expect, test } from '@playwright/test';

import { nationalParks } from '../../../../back-end/application/geo-location-data/national-parks/nationalParks.ts';

test.describe('National park gallery', () => {
  test.use({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  });

  test.beforeEach(async ({ page }) => {
    await page.goto('/national-parks');
    await page.evaluate(() => document.fonts.ready);
  });

  test.describe('success test cases', () => {
    test('swipes down through the gallery and back to the top', async ({
      page,
    }) => {
      const actualGallery = page.getByRole('region', {
        name: 'National park results',
      });

      const searchBox = actualGallery.getByRole('searchbox', {
        name: 'Search parks',
      });

      const testSwipe = await actualGallery.evaluate((element) => {
        const { left, width } = element.getBoundingClientRect();

        return {
          x: left + width / 2,
          startY: window.innerHeight * 0.8,
          returnY: window.innerHeight * 0.2,
          distance: window.innerHeight * 0.6,
        };
      });

      const touchSession = await page.context().newCDPSession(page);

      try {
        await touchSession.send('Input.synthesizeScrollGesture', {
          x: testSwipe.x,
          y: testSwipe.startY,
          yDistance: -testSwipe.distance,
          gestureSourceType: 'touch',
          preventFling: true,
        });

        await expect(searchBox).not.toBeInViewport();

        await touchSession.send('Input.synthesizeScrollGesture', {
          x: testSwipe.x,
          y: testSwipe.returnY,
          yDistance: testSwipe.distance,
          gestureSourceType: 'touch',
          preventFling: true,
        });
      } finally {
        await touchSession.detach();
      }

      await expect(searchBox).toBeInViewport({ ratio: 1 });
    });

    test('taps the search field and finds a national park', async ({
      page,
    }) => {
      const actualGallery = page.getByRole('region', {
        name: 'National park results',
      });

      const searchBox = actualGallery.getByRole('searchbox', {
        name: 'Search parks',
      });

      await searchBox.tap();
      await expect(searchBox).toBeFocused();
      await searchBox.fill(nationalParks.lakeDistrict.name);

      const actualMatchingParkHeading = actualGallery.getByRole('heading', {
        name: nationalParks.lakeDistrict.name,
        exact: true,
      });

      await expect(actualMatchingParkHeading).toBeInViewport();
    });
  });

  test.describe('failure test cases', () => {
    test('shows a no-results message when searching for a park that does not exist', async ({
      page,
    }) => {
      const actualGallery = page.getByRole('region', {
        name: 'National park results',
      });

      const searchBox = actualGallery.getByRole('searchbox', {
        name: 'Search parks',
      });

      const invalidSearchParameter = 'Atlantis National Park';

      await searchBox.tap();
      await searchBox.fill(invalidSearchParameter);

      const actualNoResultsMessage = actualGallery.getByRole('status');

      await expect(actualNoResultsMessage).toHaveText(
        `No national parks match “${invalidSearchParameter}”. Try another search.`,
      );
      await expect(actualNoResultsMessage).toBeInViewport();
      await expect(actualGallery.getByRole('article')).toHaveCount(0);
    });
  });
});
