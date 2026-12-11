import { expect, test, type Page } from '@playwright/test';

import { mockMapWeatherData } from '../../../map/e2e-tests/test-helpers/mockMapWeatherData.ts';

test.use({
  geolocation: { latitude: 53.35, longitude: -1.83 },
  permissions: ['geolocation'],
});

const viewports = [
  { width: 320, height: 932 },
  { width: 390, height: 844 },
  { width: 430, height: 932 },
  { width: 568, height: 320 },
  { width: 844, height: 390 },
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

for (const { width, height } of viewports) {
  test(`rounded navigation fits at ${width} by ${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await mockMapWeatherData(page);
    await page.goto('/home');
    const navigation = page.getByRole('navigation', {
      name: 'Primary navigation',
    });

    await expect(navigation).toBeVisible();
    await expectNavigationLayout(page, width, height);

    // Keep changing map tiles and gallery images out of the rounded corners.
    await page.addStyleTag({ content: 'main { visibility: hidden; }' });

    for (const label of ['Home', 'Map', 'National Parks']) {
      const link = navigation.getByRole('link', { name: label, exact: true });
      await link.click();
      await expect(link).toHaveAttribute('aria-current', 'page');
      await expect(navigation.locator('[aria-current="page"]')).toHaveCount(1);
      await expect(navigation).toHaveScreenshot(
        `navigation-${label.toLowerCase().replaceAll(' ', '-')}-${width}x${height}.png`,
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
