import { expect, test, type Locator, type Page } from '@playwright/test';

import { createWeatherDataTestData } from '../../../../../back-end/application/weather-data-cache/tests/createWeatherDataTestData.ts';

async function expectKeyboardFocus(locator: Locator): Promise<void> {
  await expect(locator).toBeFocused();
  await expect(locator).toHaveCSS('outline-style', 'solid');
  await expect(locator).toHaveCSS('outline-width', '3px');
}

async function expectNoHorizontalOverflow(page: Page): Promise<void> {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );

  expect(overflow).toBeLessThanOrEqual(1);
}

async function focusWithKeyboard(page: Page, locator: Locator): Promise<void> {
  // WebKit uses Option+Tab to include buttons and links in keyboard navigation.
  const tabKey =
    page.context().browser()?.browserType().name() === 'webkit'
      ? 'Alt+Tab'
      : 'Tab';
  for (let tabCount = 0; tabCount < 12; tabCount += 1) {
    await page.keyboard.press(tabKey);
    const focused = await locator.evaluate(
      (element) => element === document.activeElement,
    );
    if (focused === true) return;
  }
  await expect(locator).toBeFocused();
}

async function preparePageForScreenshot(page: Page): Promise<void> {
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

test.use({
  geolocation: { latitude: 53.35, longitude: -1.83 },
  permissions: ['geolocation'],
  colorScheme: 'light',
});
test.beforeEach(async ({ page }) => {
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
});

const viewports = [
  { name: 'desktop', width: 1280, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
  { name: 'narrow-mobile', width: 320, height: 700 },
  { name: 'landscape', width: 844, height: 390 },
  { name: 'tablet-portrait', width: 1032, height: 1376 },
  { name: 'small-tablet-portrait', width: 768, height: 1024 },
  { name: 'tablet-landscape', width: 1376, height: 1032 },
  { name: 'small-tablet-landscape', width: 1024, height: 768 },
];

for (const { name, width, height } of viewports) {
  test.describe(name, () => {
    test.use({ viewport: { width, height } });

    test('preserves the home page and populated carousel appearance', async ({
      page,
    }) => {
      await page.goto('/home');
      const carousel = page.getByRole('region', {
        name: 'Nearby national park locations',
      });

      const introduction = page.getByRole('main').locator(':scope > header');

      await expect(
        introduction.getByRole('heading', { name: 'National parks near you' }),
      ).toBeVisible();
      await expect(introduction).toContainText(
        'Explore and discover the current conditions of nearby parks',
      );
      await expect(
        page
          .getByRole('main')
          .locator(':scope > header + div')
          .getByRole('region', { name: 'Nearby national park locations' }),
      ).toHaveAttribute('aria-label', 'Nearby national park locations');
      await expect(carousel.locator('article')).toHaveCount(3);
      await preparePageForScreenshot(page);
      await expectNoHorizontalOverflow(page);
      await expect(page).toHaveScreenshot(`home-${name}.png`, {
        fullPage: true,
        maxDiffPixelRatio: 0,
        threshold: 0.1,
      });
      if (height > 500) {
        await page
          .getByRole('main')
          .locator('..')
          .evaluate((element) => {
            element.scrollTop = element.scrollHeight;
          });
        await expect(page).toHaveScreenshot(`home-bottom-${name}.png`);
      }
    });

    test('preserves the loading and weather-error appearance', async ({
      page,
    }) => {
      let finishRequest = (): void => {};
      const requestCanFinish = new Promise<void>((resolve) => {
        finishRequest = resolve;
      });
      await page.route('**/visual-test-weather-cache', async (route) => {
        await requestCanFinish;
        await route.fulfill({
          status: 500,
          json: { error: 'Weather unavailable' },
        });
      });
      await page.goto('/home');
      await expect(
        page.getByRole('status', { name: 'Loading nearby parks' }),
      ).toBeVisible();
      await preparePageForScreenshot(page);
      await page
        .getByRole('status', { name: 'Loading nearby parks' })
        .scrollIntoViewIfNeeded();
      try {
        await expect(page).toHaveScreenshot(`home-loading-${name}.png`, {
          fullPage: true,
          maxDiffPixelRatio: 0,
          threshold: 0.1,
        });
      } finally {
        finishRequest();
      }
      await expect(
        page.getByRole('alert', { name: 'Nearby parks are unavailable' }),
      ).toBeVisible();
      await page
        .getByRole('alert', { name: 'Nearby parks are unavailable' })
        .scrollIntoViewIfNeeded();
      await expect(page).toHaveScreenshot(`home-error-${name}.png`, {
        fullPage: true,
        maxDiffPixelRatio: 0,
        threshold: 0.1,
      });
    });

    test('preserves the location-permission guidance appearance', async ({
      page,
    }) => {
      // Simulate a denied request explicitly rather than depending on browser
      // prompts or the developer machine's OS location settings.
      await page.addInitScript(() => {
        navigator.geolocation.getCurrentPosition = (_success, error): void => {
          error?.({
            code: 1,
            message: 'Permission denied',
            PERMISSION_DENIED: 1,
            POSITION_UNAVAILABLE: 2,
            TIMEOUT: 3,
          });
        };
      });
      await page.goto('/home');
      await expect(
        page.getByRole('alert', { name: 'Location access is off' }),
      ).toBeVisible();
      await preparePageForScreenshot(page);
      await page
        .getByRole('alert', { name: 'Location access is off' })
        .scrollIntoViewIfNeeded();
      await expect(page).toHaveScreenshot(`home-location-denied-${name}.png`, {
        fullPage: true,
        maxDiffPixelRatio: 0,
        threshold: 0.1,
      });
    });

    test('preserves park browsing and keyboard controls', async ({ page }) => {
      await page.goto('/home');
      const carousel = page.getByRole('region', {
        name: 'Nearby national park locations',
      });
      await expect(carousel.locator('article')).toHaveCount(3);
      await preparePageForScreenshot(page);
      if (width >= 1024 && height >= 600 && width > height) {
        await expect(page.getByLabel('Choose carousel slide')).toBeHidden();
        const homeLink = page.getByRole('link', { name: 'Home', exact: true });
        await focusWithKeyboard(page, homeLink);
        await expectKeyboardFocus(homeLink);
        for (const card of await carousel.getByRole('article').all()) {
          await expect(card).toBeInViewport({ ratio: 1 });
        }
        return;
      }
      const firstDot = page.getByRole('button', { name: 'Show slide 1' });
      await focusWithKeyboard(page, firstDot);
      await expectKeyboardFocus(firstDot);
      await page.keyboard.press(
        page.context().browser()?.browserType().name() === 'webkit'
          ? 'Alt+Tab'
          : 'Tab',
      );
      const secondDot = page.getByRole('button', { name: 'Show slide 2' });
      await expectKeyboardFocus(secondDot);
      await page.keyboard.press('Enter');
      await expect(secondDot).toHaveAttribute('aria-current', 'true');
      await expect(
        carousel.getByRole('group', { name: '2 of 3' }),
      ).toBeInViewport();
      await expect(carousel).toHaveScreenshot(
        `carousel-second-slide-${name}.png`,
        {
          maxDiffPixelRatio: 0,
          threshold: 0.1,
        },
      );
    });
    test('preserves splash artwork and typography before the fade', async ({
      page,
    }) => {
      // Pause JS timers before navigation so the splash cannot disappear
      // while images load or Playwright obtains a stable screenshot.
      await page.clock.install({ time: new Date('2026-10-21T12:00:00Z') });
      await page.clock.pauseAt(new Date('2026-10-21T12:00:01Z'));
      await page.goto('/');
      await expect(
        page.getByRole('heading', { name: 'Sunny spells' }),
      ).toBeVisible();
      await preparePageForScreenshot(page);
      const artwork = page
        .locator('section')
        .filter({
          has: page.getByRole('heading', { name: 'Sunny spells' }),
        })
        .locator('img');
      await expect(artwork).toBeInViewport({ ratio: 1 });
      await expect(page).toHaveScreenshot(`splash-${name}.png`, {
        maxDiffPixelRatio: 0,
        threshold: 0.1,
      });
    });
  });
}
