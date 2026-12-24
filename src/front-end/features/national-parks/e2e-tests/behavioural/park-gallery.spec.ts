import { expect, test, type Locator, type Page } from '@playwright/test';

import { nationalParks } from '../../../../../back-end/application/geo-location-data/national-parks/nationalParks.ts';

test.describe('National park gallery', () => {
  function getGallery(
    page: Page,
  ): Record<'searchBox' | 'cards' | 'message', Locator> {
    const gallery = page.getByRole('main');

    return {
      searchBox: gallery.getByRole('searchbox', { name: 'Search parks' }),
      cards: gallery.getByRole('article'),
      message: gallery.getByRole('status'),
    };
  }

  test.beforeEach(async ({ page }) => {
    await page.goto('/national-parks');
  });

  test.describe('success test cases', () => {
    test('swipes down through the gallery and back to the top', async ({
      page,
    }) => {
      const { searchBox } = getGallery(page);
      await expect(searchBox).toBeInViewport({ ratio: 1 });

      const { width, height } = page.viewportSize()!;

      const scrollUpDistance = height * 0.4;

      const scrollDownDistance = -scrollUpDistance;

      const touchSession = await page.context().newCDPSession(page);

      async function swipe(yDistance: number): Promise<void> {
        await touchSession.send('Input.synthesizeScrollGesture', {
          x: width / 2,
          y: height / 2,
          yDistance,
          gestureSourceType: 'touch',
        });
      }

      try {
        await swipe(scrollDownDistance);
        await expect(searchBox).not.toBeInViewport();

        await swipe(scrollUpDistance);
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
