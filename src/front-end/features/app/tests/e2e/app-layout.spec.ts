import { expect, test } from '@playwright/test';

import { mockWeatherData } from './visual-regression.helpers.ts';

test.use({
  geolocation: { latitude: 53.35, longitude: -1.83 },
  permissions: ['geolocation'],
  serviceWorkers: 'block',
});

for (const viewport of [
  { width: 1280, height: 900 },
  { width: 390, height: 700 },
  { width: 844, height: 390 },
  { width: 601, height: 900 },
]) {
  test.describe(`AppLayout at ${viewport.width} by ${viewport.height}`, () => {
    test.beforeEach(async ({ page }) => {
      await page.setViewportSize(viewport);
      await mockWeatherData(page);
    });

    for (const route of ['/home', '/national-parks']) {
      test(`scrolls ${route} inside the layout while navigation stays visible`, async ({
        page,
      }) => {
        await page.goto(route);
        await expect(page.locator('article')).toHaveCount(
          route === '/home' ? 3 : 15,
        );
        // Loaded fonts can change the page height after the cards appear.
        await page.evaluate(() => document.fonts.ready);

        const main = page.getByRole('main');

        const content = main.locator('..');

        const navigation = page.getByRole('navigation', {
          name: 'Primary navigation',
        });

        const navigationBeforeScroll = await navigation.boundingBox();

        await expect(content).toHaveCSS('overflow-y', 'auto');
        await expect(main).not.toHaveCSS('overflow-y', 'auto');

        await content.evaluate((element) => {
          element.scrollTop = element.scrollHeight;
        });

        await expect
          .poll(() => content.evaluate((element) => element.scrollTop))
          .toBeGreaterThan(0);
        expect(await navigation.boundingBox()).toEqual(navigationBeforeScroll);

        const lastContent =
          route === '/home'
            ? page.getByRole('button', { name: 'Show slide 3' })
            : page.locator('article').last();

        const contentBounds = await content.boundingBox();

        const lastContentBounds = await lastContent.boundingBox();

        expect(contentBounds).not.toBeNull();
        expect(lastContentBounds).not.toBeNull();
        expect(
          lastContentBounds!.y + lastContentBounds!.height,
        ).toBeLessThanOrEqual(contentBounds!.y + contentBounds!.height + 1);
        expect(
          await page.evaluate(
            () => document.documentElement.scrollHeight - innerHeight,
          ),
        ).toBeLessThanOrEqual(1);
      });
    }

    test('fills the content area with the map without scrolling', async ({
      page,
    }) => {
      await page.goto('/map');
      const main = page.getByRole('main');

      const content = main.locator('..');

      const map = page.getByLabel('Interactive map of UK national parks', {
        exact: true,
      });

      await expect(map).toBeVisible();
      const contentBounds = await content.boundingBox();

      const mapBounds = await map.boundingBox();

      expect(contentBounds).not.toBeNull();
      expect(mapBounds).not.toBeNull();
      expect(mapBounds!.width).toBeCloseTo(contentBounds!.width, 0);
      expect(mapBounds!.height).toBeCloseTo(contentBounds!.height, 0);
      expect(
        await content.evaluate(
          (element) => element.scrollHeight - element.clientHeight,
        ),
      ).toBeLessThanOrEqual(1);
    });
  });
}
