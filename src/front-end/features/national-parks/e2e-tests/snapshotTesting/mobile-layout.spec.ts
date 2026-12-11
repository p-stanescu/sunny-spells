import { expect, test } from '@playwright/test';

// The visual regression suite already checks overflow at 320px and 390px.
test('national parks content fits at 430px', async ({ page }) => {
  await page.setViewportSize({ width: 430, height: 932 });
  await page.goto('/national-parks');
  await expect(
    page.getByRole('heading', { name: 'National Parks', exact: true }),
  ).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});

for (const viewport of [
  { width: 390, height: 844 },
  { width: 844, height: 390 },
  { width: 1280, height: 900 },
]) {
  test(`gallery scrolls behind navigation at ${viewport.width} by ${viewport.height}`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto('/national-parks');
    const content = page.getByRole('main').locator('..');
    const navigation = page.getByRole('navigation', {
      name: 'Primary navigation',
    });
    await expect(page.locator('article')).toHaveCount(15);

    const contentBounds = await content.boundingBox();
    expect(contentBounds?.height).toBe(viewport.height);
    expect(contentBounds?.width).toBe(viewport.width);

    await content.evaluate((element) => {
      element.scrollTop = element.scrollHeight;
    });
    const lastCard = await page.locator('article').last().boundingBox();
    const navigationBounds = await navigation.boundingBox();
    if (lastCard === null || navigationBounds === null)
      throw new Error('Gallery or navigation is not visible');

    if (viewport.height <= 500) {
      expect(lastCard.x).toBeGreaterThan(
        navigationBounds.x + navigationBounds.width,
      );
    } else {
      expect(lastCard.y + lastCard.height).toBeLessThan(navigationBounds.y);
    }
  });
}
