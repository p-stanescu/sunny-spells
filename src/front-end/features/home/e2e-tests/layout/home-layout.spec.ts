import { expect, test } from '@playwright/test';

import { mockMapWeatherData } from '../../../map/e2e-tests/test-helpers/mockMapWeatherData.ts';

test.describe('Home page layout', () => {
  test.use({
    geolocation: { latitude: 53.35, longitude: -1.83 },
    permissions: ['geolocation'],
  });

  test.beforeEach(async ({ page }) => {
    await mockMapWeatherData(page);
    await page.goto('/home');
  });

  test('Banner positioning', async ({ page }) => {
    const banner = page.getByRole('img', { name: /^Two hikers/ });

    const heading = page.getByRole('heading', {
      name: 'National parks near you',
    });

    const { width, height } = page.viewportSize()!;

    const isNarrowPortrait = width < height && width < 768;

    const bannerBox = (await banner.boundingBox())!;

    const headingBox = (await heading.boundingBox())!;

    if (isNarrowPortrait) {
      await test.step('The banner sits above the heading', () => {
        expect(bannerBox.y + bannerBox.height).toBeLessThanOrEqual(
          headingBox.y,
        );
      });
    } else {
      await test.step('The heading sits to the left of the banner', () => {
        expect(headingBox.x + headingBox.width).toBeLessThanOrEqual(
          bannerBox.x,
        );
      });

      await test.step('The heading and banner share the same row', () => {
        expect(headingBox.y).toBeLessThan(bannerBox.y + bannerBox.height);
        expect(headingBox.y + headingBox.height).toBeGreaterThan(bannerBox.y);
      });
    }
  });

  test('Carousel card positioning', async ({ page }) => {
    const carousel = page.getByRole('region', {
      name: 'Nearby national park locations',
    });

    const cards = carousel.getByRole('article');

    const { width, height } = page.viewportSize()!;

    const isWideLandscape = width >= 960 && width > height;

    await expect(cards).toHaveCount(3);

    if (isWideLandscape) {
      const first = (await cards.first().boundingBox())!;

      const second = (await cards.nth(1).boundingBox())!;

      const third = (await cards.last().boundingBox())!;

      await test.step('The top edges of all three cards align', () => {
        expect(second.y).toBe(first.y);
        expect(third.y).toBe(first.y);
      });

      await test.step('The cards sit left to right without overlap', () => {
        expect(first.x + first.width).toBeLessThanOrEqual(second.x);
        expect(second.x + second.width).toBeLessThanOrEqual(third.x);
      });

      await test.step('All three cards fit fully on screen', async () => {
        for (const card of await cards.all()) {
          await expect(card).toBeInViewport({ ratio: 1 });
        }
      });
    } else {
      await test.step('Only the first card is in view', async () => {
        await expect(cards.first()).toBeInViewport();
        await expect(cards.nth(1)).not.toBeInViewport();
        await expect(cards.last()).not.toBeInViewport();
      });
    }
  });

  test('Navbar positioning', async ({ page }) => {
    const navbar = page.getByRole('navigation', { name: 'Primary navigation' });
    await expect(navbar).toBeInViewport({ ratio: 1 });

    const viewport = page.viewportSize()!;

    const box = (await navbar.boundingBox())!;

    const leftGap = box.x;

    const topGap = box.y;

    const rightGap = viewport.width - (leftGap + box.width);

    const bottomGap = viewport.height - (topGap + box.height);

    const maxEdgeGap = 16;

    if (viewport.width > viewport.height) {
      await test.step('The vertical navbar is centred on the right', () => {
        expect(box.height).toBeGreaterThan(box.width);
        expect(rightGap).toBeLessThanOrEqual(maxEdgeGap);
        expect(topGap).toBeCloseTo(bottomGap, 0);
      });
    } else {
      await test.step('The horizontal navbar is centred at the bottom', () => {
        expect(box.width).toBeGreaterThan(box.height);
        expect(bottomGap).toBeLessThanOrEqual(maxEdgeGap);
        expect(leftGap).toBeCloseTo(rightGap, 0);
      });
    }
  });
});
