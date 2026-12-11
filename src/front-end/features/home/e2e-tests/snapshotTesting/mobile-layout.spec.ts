import { expect, test, type Page } from '@playwright/test';

import { mockMapWeatherData } from '../../../map/e2e-tests/test-helpers/mockMapWeatherData.ts';

test.use({
  geolocation: { latitude: 53.35, longitude: -1.83 },
  permissions: ['geolocation'],
});

const viewports = [
  { width: 320, height: 568 },
  { width: 320, height: 932 },
  { width: 375, height: 667 },
  { width: 390, height: 844 },
  { width: 412, height: 924 },
  { width: 430, height: 932 },
  { width: 568, height: 320 },
  { width: 667, height: 375 },
  { width: 844, height: 390 },
  { width: 924, height: 412 },
  { width: 932, height: 430 },
  { width: 768, height: 1024 },
  { width: 1280, height: 900 },
  { width: 1920, height: 1080 },
];

async function expectNavigationLayout(
  page: Page,
  width: number,
  height: number,
): Promise<void> {
  const navigation = page.getByRole('navigation', {
    name: 'Primary navigation',
  });
  const bounds = await navigation.boundingBox();
  if (bounds === null) throw new Error('Navigation is not visible');
  expect(bounds.x).toBeGreaterThan(0);
  expect(bounds.y + bounds.height).toBeLessThan(height);

  if (width > height && height <= 500) {
    expect(bounds.width).toBeLessThanOrEqual(64);
    const contentBounds = await page
      .getByRole('main')
      .locator(':scope > header')
      .boundingBox();
    expect(contentBounds?.x).toBeGreaterThanOrEqual(bounds.x + bounds.width);
  } else {
    expect(bounds.height).toBeLessThanOrEqual(width <= 600 ? 100 : 144);
    expect(bounds.width).toBeCloseTo(Math.min(768, width - 24), 0);
    expect(bounds.x).toBeCloseTo((width - bounds.width) / 2, 0);
  }

  for (const link of await navigation.getByRole('link').all()) {
    const linkBounds = await link.boundingBox();
    expect(linkBounds?.height).toBeGreaterThanOrEqual(44);
    expect(linkBounds?.width).toBeGreaterThanOrEqual(44);
    expect(
      await link.evaluate(
        (element) => element.scrollWidth <= element.clientWidth,
      ),
    ).toBe(true);
  }
}

async function expectHomeGaps(page: Page): Promise<void> {
  const header = await page
    .getByRole('main')
    .locator(':scope > header')
    .boundingBox();
  const carousel = await page
    .getByRole('region', { name: 'Nearby national park locations' })
    .boundingBox();
  if (!header || !carousel) throw new Error('Home content is not visible');
  const headerToCarousel = carousel.y - (header.y + header.height);
  expect(headerToCarousel).toBeGreaterThanOrEqual(0);
  expect(headerToCarousel).toBeLessThanOrEqual(24);

  const card = await page.locator('article').first().boundingBox();
  const dots = await page.getByLabel('Choose carousel slide').boundingBox();
  const navbar = await page
    .getByRole('navigation', { name: 'Primary navigation' })
    .boundingBox();
  if (!card || !dots || !navbar) throw new Error('Home content is not visible');
  const cardToDots = dots.y - (card.y + card.height);
  const dotsToNavigation = navbar.y - (dots.y + dots.height);
  expect(dotsToNavigation).toBeCloseTo(cardToDots, 0);
}

async function expectHomeLayout(
  page: Page,
  width: number,
  height: number,
): Promise<void> {
  const selectors = page.getByLabel('Choose carousel slide');
  await expect(selectors).toBeVisible();
  const photo = await page
    .locator('article')
    .first()
    .getByRole('img')
    .boundingBox();
  if (!photo) throw new Error('Carousel photo is not visible');
  expect(photo.height).toBeGreaterThanOrEqual(photo.width - 1);

  const scroller = page.getByRole('main').locator('..');
  if ((width === 375 && height === 667) || height <= 500) {
    const scrollableHeight = await scroller.evaluate(
      (element) => element.scrollHeight - element.clientHeight,
    );
    expect(scrollableHeight).toBeGreaterThan(0);
  }
  await scroller.evaluate((element) => {
    element.scrollTop = element.scrollHeight;
  });
  await expect(selectors).toBeInViewport({ ratio: 1 });
  if (height > 500) await expectHomeGaps(page);

  if ([375, 412, 667, 924].includes(width)) {
    await expect(page).toHaveScreenshot(`home-${width}x${height}.png`);
  }
}

for (const { width, height } of viewports) {
  test(`home layout and navigation fit at ${width} by ${height}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await mockMapWeatherData(page);
    await page.goto('/home');
    const navigation = page.getByRole('navigation', {
      name: 'Primary navigation',
    });

    await expect(navigation).toBeVisible();
    await expectNavigationLayout(page, width, height);

    await expectHomeLayout(page, width, height);

    // Keep changing map tiles and gallery images out of the rounded corners.
    await page.addStyleTag({ content: 'main { visibility: hidden; }' });

    for (const label of ['Home', 'Map', 'National Parks']) {
      const link = navigation.getByRole('link', { name: label, exact: true });
      await link.click();
      await expect(link).toHaveAttribute('aria-current', 'page');
      await expect(navigation.locator('[aria-current="page"]')).toHaveCount(1);
      const navigationBounds = await navigation.boundingBox();
      if (!navigationBounds) throw new Error('Navigation is not visible');
      // Capture the sticky navbar without scrolling it into view.
      await expect(page).toHaveScreenshot(
        `navigation-${label.toLowerCase().replaceAll(' ', '-')}-${width}x${height}.png`,
        { clip: navigationBounds },
      );
    }

    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Shift+Tab');
    await expect(
      navigation.getByRole('link', { name: 'Home', exact: true }),
    ).toBeFocused();
    await expect(
      navigation.getByRole('link', { name: 'Home', exact: true }),
    ).toHaveCSS('outline-style', 'solid');
  });
}
