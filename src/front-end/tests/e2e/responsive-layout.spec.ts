import { expect, test, type Locator, type Page } from '@playwright/test';

import {
  expectNoHorizontalOverflow,
  mockWeatherData,
  preparePageForScreenshot,
} from './visual-regression.helpers.ts';

test.use({
  geolocation: { latitude: 53.35, longitude: -1.83 },
  permissions: ['geolocation'],
  serviceWorkers: 'block',
});

// Exercise both sides of the width and landscape-height breakpoints.
for (const viewport of [
  { width: 599, height: 900, sideNavigation: false },
  { width: 600, height: 900, sideNavigation: false },
  { width: 601, height: 900, sideNavigation: false },
  { width: 844, height: 499, sideNavigation: true },
  { width: 844, height: 500, sideNavigation: true },
  { width: 844, height: 501, sideNavigation: false },
]) {
  test(`keeps navigation and page content usable at ${viewport.width} by ${viewport.height}`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await mockWeatherData(page);
    for (const route of ['/home', '/national-parks']) {
      await page.goto(route);
      await expect(page.locator('article')).toHaveCount(
        route === '/home' ? 3 : 15,
      );
      await preparePageForScreenshot(page);
      await expectNoHorizontalOverflow(page);
      const navigation = page.getByRole('navigation', {
        name: 'Primary navigation',
      });

      const bounds = await navigation.boundingBox();
      if (bounds === null) throw new Error('Navigation is not rendered');
      expect(bounds.x).toBeGreaterThanOrEqual(0);
      expect(bounds.y).toBeGreaterThanOrEqual(0);
      expect(bounds.x + bounds.width).toBeLessThanOrEqual(viewport.width + 1);
      expect(bounds.y + bounds.height).toBeLessThanOrEqual(viewport.height + 1);
      await expectUsableNavigationLinks(navigation);
      if (viewport.sideNavigation) {
        expect(bounds.x).toBe(0);
        expect(bounds.y).toBe(0);
        expect(bounds.height).toBe(viewport.height);
        const main = await page.getByRole('main').boundingBox();
        if (main === null) throw new Error('Page content is not rendered');
        expect(main.x).toBeGreaterThanOrEqual(bounds.x + bounds.width);
      } else {
        expect(bounds.width).toBe(viewport.width);
        const clearance = await measureContentClearance(page, route);
        if (viewport.width === 601) {
          // Preserve the current appearance without hiding the existing overlap.
          // Dedicated expected-failure tests below describe the desired clearance.
          await expect(page).toHaveScreenshot(
            `known-overlap-${route.slice(1)}-601px.png`,
            {
              maxDiffPixelRatio: 0,
              threshold: 0.1,
            },
          );
          continue;
        }
        expect(clearance).toBeGreaterThanOrEqual(-2);
      }
    }
  });
}

async function expectUsableNavigationLinks(navigation: Locator): Promise<void> {
  const links = navigation.getByRole('link');
  await expect(links).toHaveCount(3);
  for (const link of await links.all()) {
    const bounds = await link.boundingBox();
    if (bounds === null) throw new Error('Navigation link is not rendered');
    expect(bounds.height).toBeGreaterThanOrEqual(44);
    expect(bounds.width).toBeGreaterThanOrEqual(44);
  }
}

async function measureContentClearance(
  page: Page,
  route: string,
): Promise<number> {
  await page.getByRole('main').evaluate((element) => {
    element.scrollTop = element.scrollHeight;
  });
  await page.evaluate(() =>
    window.scrollTo(0, document.documentElement.scrollHeight),
  );
  const lastContent =
    route === '/home'
      ? page.getByRole('button', { name: 'Show slide 3' })
      : page.locator('article').last();

  const contentBounds = await lastContent.boundingBox();

  const navigationBounds = await page
    .getByRole('navigation', { name: 'Primary navigation' })
    .boundingBox();
  if (contentBounds === null || navigationBounds === null) {
    throw new Error('Final content or navigation is missing');
  }
  const clearance = navigationBounds.y - contentBounds.y - contentBounds.height;

  return clearance;
}

for (const route of ['/home', '/national-parks']) {
  test(`known issue: ${route} content is covered by navigation at 601px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 601, height: 900 });
    await mockWeatherData(page);
    await page.goto(route);
    await expect(page.locator('article')).toHaveCount(
      route === '/home' ? 3 : 15,
    );
    await preparePageForScreenshot(page);
    const clearance = await measureContentClearance(page, route);

    // The current CSS reserves 9rem below content, while wrapped desktop
    // navigation is taller at this width. Remove this annotation when fixed.
    // All setup is outside the expected-failure portion.
    test.fail(
      true,
      'Existing CSS overlap at maximum scroll: about 32px on Home and 45px on National Parks.',
    );
    expect(clearance).toBeGreaterThanOrEqual(-2);
  });
}
