import { expect, test } from '@playwright/test';

for (const viewport of [
  { width: 768, height: 1024 },
  { width: 1376, height: 1032 },
]) {
  test(`tablet gallery reflows to one column with larger text at ${viewport.width} by ${viewport.height}`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto('/national-parks');
    const cards = page.getByRole('article');
    await expect(cards).toHaveCount(15);
    const first = cards.first();
    const second = cards.nth(1);
    expect((await first.boundingBox())!.y).toBe(
      (await second.boundingBox())!.y,
    );

    await page.addStyleTag({ content: 'html { font-size: 200% }' });
    expect((await second.boundingBox())!.y).toBeGreaterThan(
      (await first.boundingBox())!.y,
    );
    const scroller = page.getByRole('main').locator('..');
    expect(
      await scroller.evaluate(
        (element) => element.scrollWidth - element.clientWidth,
      ),
    ).toBe(0);
  });
}

for (const viewport of [
  { width: 667, height: 375 },
  { width: 924, height: 412 },
]) {
  test(`gallery photos fill the card height at ${viewport.width} by ${viewport.height}`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto('/national-parks');
    const card = page.locator('article').filter({
      has: page.getByRole('heading', {
        name: 'Loch Lomond & The Trossachs',
        exact: true,
      }),
    });
    await card.scrollIntoViewIfNeeded();
    const photo = card.getByRole('img');
    await photo.evaluate((image: HTMLImageElement) => image.decode());
    const cardBounds = await card.boundingBox();
    const photoBounds = await photo.boundingBox();
    if (!cardBounds || !photoBounds)
      throw new Error('Park card is not visible');

    const topGap = photoBounds.y - cardBounds.y;
    const bottomGap =
      cardBounds.y + cardBounds.height - (photoBounds.y + photoBounds.height);
    expect(bottomGap).toBeCloseTo(topGap, 0);
    await expect(card).toHaveScreenshot(
      `park-photo-${viewport.width}x${viewport.height}.png`,
    );
  });
}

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
  { width: 430, height: 932 },
  { width: 600, height: 900 },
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
      const cardGap = await page
        .getByRole('region', { name: 'National park results' })
        .evaluate((element) => parseFloat(getComputedStyle(element).rowGap));
      const navigationGap = navigationBounds.y - (lastCard.y + lastCard.height);
      expect(navigationGap).toBeCloseTo(cardGap, 0);
    }
  });
}
