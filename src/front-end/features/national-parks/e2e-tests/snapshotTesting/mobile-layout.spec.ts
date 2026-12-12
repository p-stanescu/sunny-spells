import { expect, test, type Locator } from '@playwright/test';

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
  { width: 960, height: 1440 },
  { width: 844, height: 390 },
  { width: 1280, height: 900 },
]) {
  test(`navigation stays in place while the gallery scrolls at ${viewport.width} by ${viewport.height}`, async ({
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
    const initialNavigation = await navigation.boundingBox();

    await content.evaluate((element) => {
      element.scrollTop = element.scrollHeight;
    });
    const lastCard = await page.locator('article').last().boundingBox();
    const navigationBounds = await navigation.boundingBox();
    if (lastCard === null || navigationBounds === null)
      throw new Error('Gallery or navigation is not visible');

    expect(navigationBounds.x).toBe(initialNavigation!.x);
    expect(navigationBounds.y).toBeCloseTo(initialNavigation!.y, 0);
    const landscape = viewport.width > viewport.height;
    if (landscape) {
      expect(lastCard.x + lastCard.width).toBeLessThan(navigationBounds.x);
    }
    const cardGap = await page
      .getByRole('main')
      .getByRole('list')
      .evaluate((element) => parseFloat(getComputedStyle(element).rowGap));
    const bottom = landscape ? viewport.height : navigationBounds.y;
    expect(bottom - lastCard.y - lastCard.height).toBeCloseTo(cardGap, 0);
  });
}

// A browser can scroll the gallery and move the sticky navbar as its viewport
// shrinks. The controls inside each should keep their size and spacing.
function controlLayout(elements: Locator): Promise<DOMRectInit[]> {
  return elements.evaluateAll((items) =>
    items.map((item) => {
      const { x, y, width, height } = item.getBoundingClientRect();
      const section = item.closest('main, nav')!;
      return { x, y: y - section.getBoundingClientRect().y, width, height };
    }),
  );
}

for (const { width, height, visibleHeight } of [
  { width: 390, height: 737, visibleHeight: 368 },
  { width: 844, height: 330, visibleHeight: 82 },
  { width: 768, height: 1024, visibleHeight: 490 },
  { width: 1024, height: 768, visibleHeight: 380 },
]) {
  test(`gallery follows the browser height without squeezing controls at the ${width}px breakpoint`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/national-parks');
    const search = page.getByRole('searchbox');
    await expect(search).toBeVisible();
    const scroller = page.getByRole('main').locator('..');
    const controls = page.locator('main h1, main input, nav a');
    const before = await controlLayout(controls);
    await search.click();
    await page.setViewportSize({ width, height: visibleHeight });
    await expect(scroller).toHaveCSS('height', `${visibleHeight}px`);
    await search.fill('Lake District');
    await search.scrollIntoViewIfNeeded();
    await expect(search).toBeInViewport({ ratio: 1 });
    await expect(page.getByRole('article')).toHaveCount(1);
    expect(await controlLayout(controls)).toEqual(before);
    await expect(page).toHaveScreenshot(`parks-keyboard-${width}.png`);

    const status = page.getByRole('status');
    for (const query of ['W'.repeat(50), 'W'.repeat(250)]) {
      await search.fill(query);
      await expect(search).toHaveValue(query);
      await expect(status).toBeVisible();
      expect(await controlLayout(controls)).toEqual(before);
      expect(
        await scroller.evaluate(
          (element) => element.scrollWidth - element.clientWidth,
        ),
      ).toBe(0);
    }
    await expect(status).toHaveText(
      'No national parks found. Try a shorter search.',
    );
    await page.setViewportSize({ width, height });
    await search.blur();
    expect(await controlLayout(controls)).toEqual(before);
    await expect(page).toHaveScreenshot(`parks-long-search-${width}.png`);
    await search.clear();
    await expect(page.getByRole('article')).toHaveCount(15);
  });

  test(`pressing Done keeps the gallery steady through keyboard dismissal at the ${width}px breakpoint`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/national-parks');
    const search = page.getByRole('searchbox');
    await search.click();
    await search.fill('Lake District');
    await expect(page.getByRole('article')).toHaveCount(1);
    const gallery = page.locator('main h1, main input, article, nav a');
    const before = await controlLayout(gallery);
    const navigation = page.getByRole('navigation');
    const scroller = page.getByRole('main').locator('..');
    const initialNavigation = await navigation.boundingBox();

    await page.setViewportSize({ width, height: visibleHeight });
    await search.scrollIntoViewIfNeeded();
    const openNavigation = await navigation.boundingBox();
    // iOS Done can blur the input before the viewport grows back to full height.
    await search.blur();
    expect(await navigation.boundingBox()).toEqual(openNavigation);
    expect(await controlLayout(gallery)).toEqual(before);

    const halfway = Math.round((visibleHeight + height) / 2);
    await page.setViewportSize({ width, height: halfway });
    await expect(scroller).toHaveCSS('height', `${halfway}px`);
    expect(await controlLayout(gallery)).toEqual(before);
    await page.setViewportSize({ width, height });
    await expect(scroller).toHaveCSS('height', `${height}px`);
    expect(await navigation.boundingBox()).toEqual(initialNavigation);
    expect(await controlLayout(gallery)).toEqual(before);
  });
}

test('rotation repositions navigation while the search box stays focused across breakpoints', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 737 });
  await page.goto('/national-parks');
  const search = page.getByRole('searchbox');
  const navigation = page.getByRole('navigation');
  await search.click();
  await page.setViewportSize({ width: 390, height: 368 });
  await page.setViewportSize({ width: 844, height: 330 });
  await expect(navigation).toBeInViewport({ ratio: 1 });
  const landscape = await navigation.boundingBox();
  expect(landscape!.x).toBeGreaterThan(700);
  await page.setViewportSize({ width: 844, height: 82 });
  await expect(search).toBeFocused();
  expect(await navigation.boundingBox()).toMatchObject({
    x: landscape!.x,
    width: landscape!.width,
    height: landscape!.height,
  });
  await page.setViewportSize({ width: 390, height: 737 });
  await expect(navigation).toBeInViewport({ ratio: 1 });
  expect((await navigation.boundingBox())!.y).toBeGreaterThan(600);
});
