import { expect, type Locator, type Page } from '@playwright/test';

import { createWeatherDataTestData } from './createWeatherDataTestData.ts';

export async function mockWeatherData(page: Page): Promise<void> {
  await page.route('**/r2-signed-url?asset=weather-data-cache', (route) =>
    route.fulfill({
      headers: { 'access-control-allow-origin': '*' },
      json: {
        url: '/visual-test-weather-cache',
        expiresAt: '2099-01-01T00:00:00.000Z',
      },
    }),
  );
  await page.route('**/visual-test-weather-cache', (route) =>
    route.fulfill({ json: createWeatherDataTestData() }),
  );
}

/** Stabilise native scrollbars and load lazy images before comparing the page. */
export async function preparePageForScreenshot(page: Page): Promise<void> {
  await page.evaluate(async () => {
    await document.fonts.ready;
    // Pin native scrollbar geometry without overriding the app's overflow or gutter rules.
    // macOS overlay-scrollbar preferences otherwise change the gallery's available width.
    const scrollbarStyle = document.createElement('style');
    scrollbarStyle.textContent =
      ':has(> main)::-webkit-scrollbar { width: 15px; height: 15px; background: transparent; }';
    document.head.append(scrollbarStyle);
    for (const image of document.images) {
      image.loading = 'eager';
    }
  });
  await expect
    .poll(() =>
      page.evaluate(() =>
        Array.from(document.images).every(
          (image) => image.complete && image.naturalWidth > 0,
        ),
      ),
    )
    .toBe(true);
}

export async function expectNoHorizontalOverflow(page: Page): Promise<void> {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );

  expect(overflow).toBeLessThanOrEqual(1);
}

export async function focusWithKeyboard(
  page: Page,
  locator: Locator,
): Promise<void> {
  for (let tabCount = 0; tabCount < 12; tabCount += 1) {
    await page.keyboard.press('Tab');
    const focused = await locator.evaluate(
      (element) => element === document.activeElement,
    );
    if (focused === true) return;
  }
  await expect(locator).toBeFocused();
}

export async function expectKeyboardFocus(locator: Locator): Promise<void> {
  await expect(locator).toBeFocused();
  await expect(locator).toHaveCSS('outline-style', 'solid');
  await expect(locator).toHaveCSS('outline-width', '3px');
}

export async function expectSlideAligned(slide: Locator): Promise<void> {
  await expect
    .poll(() =>
      slide.evaluate((element) => {
        const viewport = element.parentElement;
        if (viewport === null) throw new Error('Carousel viewport is missing');

        const slideBounds = element.getBoundingClientRect();

        const viewportBounds = viewport.getBoundingClientRect();

        return Math.abs(slideBounds.left - viewportBounds.left);
      }),
    )
    .toBeLessThanOrEqual(1);
}
