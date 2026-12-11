import { expect, test, type Locator, type Page } from '@playwright/test';

async function expectKeyboardFocus(locator: Locator): Promise<void> {
  await expect(locator).toBeFocused();
  await expect(locator).toHaveCSS('outline-style', 'solid');
  await expect(locator).toHaveCSS('outline-width', '3px');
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
  colorScheme: 'light',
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

    test('preserves the gallery, filtered results, and empty search appearance', async ({
      page,
    }) => {
      await page.goto('/national-parks');
      await expect(page.locator('article')).toHaveCount(15);
      await preparePageForScreenshot(page);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      await expect(page).toHaveScreenshot(`parks-${name}.png`, {
        fullPage: true,
        maxDiffPixelRatio: 0,
        threshold: 0.1,
      });

      await page
        .getByRole('main')
        .locator('..')
        .evaluate((element) => {
          element.scrollTop = element.scrollHeight;
        });
      await expect(page).toHaveScreenshot(`parks-bottom-${name}.png`, {
        maxDiffPixelRatio: 0,
        threshold: 0.1,
      });
      await page
        .getByRole('main')
        .locator('..')
        .evaluate((element) => {
          element.scrollTop = 0;
        });

      const search = page.getByRole('searchbox', { name: 'Search parks' });
      await focusWithKeyboard(page, search);
      await expectKeyboardFocus(search);
      await search.fill('Lake District');
      await expect(page.locator('article')).toHaveCount(1);
      await expect(page).toHaveScreenshot(`parks-filtered-${name}.png`, {
        fullPage: true,
        maxDiffPixelRatio: 0,
        threshold: 0.1,
      });

      await search.fill('no-matching-park');
      await expect(page.getByRole('status')).toContainText(
        'No national parks match',
      );
      await expect(page.locator('article')).toHaveCount(0);
      await page
        .getByRole('main')
        .locator('..')
        .evaluate((element) => {
          element.scrollTop = 0;
        });
      await expect(page).toHaveScreenshot(`parks-empty-${name}.png`, {
        fullPage: true,
        maxDiffPixelRatio: 0,
        threshold: 0.1,
      });
    });
  });
}
