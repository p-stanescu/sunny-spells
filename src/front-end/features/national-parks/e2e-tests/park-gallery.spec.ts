import { expect, test, type Locator, type Page } from '@playwright/test';

import { nationalParks } from '../../../../back-end/application/geo-location-data/national-parks/nationalParks.ts';

function getGallery(page: Page): {
  searchBox: Locator;
  cards: Locator;
  message: Locator;
} {
  const nationalParksGallery = page.getByRole('main');

  return {
    searchBox: nationalParksGallery.getByRole('searchbox', {
      name: 'Search parks',
    }),
    cards: nationalParksGallery.getByRole('article'),
    message: nationalParksGallery.getByRole('status'),
  };
}

test.describe('National park gallery', () => {
  const viewport = { width: 390, height: 844 };
  test.use({ viewport });

  test.beforeEach(async ({ page }) => {
    await page.goto('/national-parks');
  });

  test.describe('success test cases', () => {
    test('swipes down through the gallery and back to the top', async ({
      page,
    }) => {
      const { searchBox } = getGallery(page);
      await expect(searchBox).toBeInViewport({ ratio: 1 });

      const top = viewport.height * 0.2;
      const bottom = viewport.height * 0.8;
      const touchSession = await page.context().newCDPSession(page);

      async function swipe(fromY: number, toY: number): Promise<void> {
        await touchSession.send('Input.synthesizeScrollGesture', {
          x: viewport.width / 2,
          y: fromY,
          yDistance: toY - fromY,
          gestureSourceType: 'touch',
          preventFling: true,
        });
      }

      try {
        await swipe(bottom, top);
        await expect(searchBox).not.toBeInViewport();

        await swipe(top, bottom);
        await expect(searchBox).toBeInViewport({ ratio: 1 });
      } finally {
        await touchSession.detach();
      }
    });

    test('taps the search field and finds a national park', async ({
      page,
    }) => {
      const { searchBox, cards } = getGallery(page);
      const parkName = nationalParks.lakeDistrict.name;

      await searchBox.tap();
      await expect(searchBox).toBeFocused();
      await searchBox.fill(parkName);

      await expect(cards).toHaveCount(1);
      await expect(
        cards.getByRole('heading', { name: parkName, exact: true }),
      ).toBeInViewport();
    });
  });

  test.describe('failure test cases', () => {
    test('shows a message when no parks match', async ({ page }) => {
      const { searchBox, cards, message } = getGallery(page);
      const initialBounds = await searchBox.boundingBox();

      await searchBox.fill('Atlantis National Park');

      await expect(message).toHaveText(
        'No national parks found. Try another search.',
      );
      await expect(message).toBeInViewport();
      await expect(cards).toHaveCount(0);
      expect(await searchBox.boundingBox()).toEqual(initialBounds);
    });
  });
});
