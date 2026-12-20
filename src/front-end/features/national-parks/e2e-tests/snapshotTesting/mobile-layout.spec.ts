import { expect, test, type Locator } from '@playwright/test';

test('gallery header and cards use one column on phones and two on tablets and desktop', async ({
  page,
}) => {
  await page.goto('/national-parks');
  const header = page.locator('main header');
  const grid = page.getByRole('main').getByRole('list');

  for (const { width, height, expectedColumns } of [
    { width: 390, height: 844, expectedColumns: 1 },
    { width: 768, height: 390, expectedColumns: 1 },
    { width: 952, height: 427, expectedColumns: 1 },
    { width: 767, height: 1024, expectedColumns: 1 },
    { width: 768, height: 447, expectedColumns: 1 },
    { width: 768, height: 448, expectedColumns: 2 },
    { width: 768, height: 1024, expectedColumns: 2 },
    { width: 1024, height: 380, expectedColumns: 2 },
    { width: 1024, height: 768, expectedColumns: 2 },
    { width: 1920, height: 1080, expectedColumns: 2 },
  ]) {
    await page.setViewportSize({ width, height });
    const columns = await grid.evaluate(
      (element) => getComputedStyle(element).gridTemplateColumns,
    );
    expect(columns.split(' ')).toHaveLength(expectedColumns);
    await expect(header).toHaveCSS('grid-template-columns', columns);
  }
});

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
    const heading = await page.getByRole('heading', { level: 1 }).boundingBox();
    const search = await page.getByRole('searchbox').boundingBox();
    expect(search!.y).toBeGreaterThanOrEqual(heading!.y + heading!.height);
    expect((await second.boundingBox())!.y).toBeGreaterThan(
      (await first.boundingBox())!.y,
    );
    const scroller = page.locator('#app-page');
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
  test(`navigation stays in place while the gallery scrolls at the ${viewport.width} by ${viewport.height} breakpoint`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto('/national-parks');
    const content = page.locator('#app-page');
    const navigation = page.getByRole('navigation', {
      name: 'Primary navigation',
    });
    await expect(page.locator('article')).toHaveCount(15);

    const layout = page.locator('#app-layout');
    await expect(layout).toHaveCSS('height', `${viewport.height}px`);
    await expect(layout).toHaveCSS('width', `${viewport.width}px`);
    await expect(content.getByRole('navigation')).toHaveCount(0);
    const navigationBounds = await navigation.boundingBox();
    if (!navigationBounds) throw new Error('Navigation is not visible');
    const topGap = await page
      .locator('main header')
      .evaluate((header) => header.getBoundingClientRect().top);

    for (const fraction of [0.5, 0.95, 1]) {
      await content.evaluate((element, fraction) => {
        element.scrollTop =
          (element.scrollHeight - element.clientHeight) * fraction;
      }, fraction);
      await expect(navigation).toBeInViewport({ ratio: 1 });
      expect(await navigation.boundingBox()).toEqual(navigationBounds);
    }
    const lastCard = await page.locator('article').last().boundingBox();
    if (!lastCard) throw new Error('Last card is not visible');

    const landscape = viewport.width > viewport.height;
    if (landscape) {
      expect(lastCard.x + lastCard.width).toBeLessThan(navigationBounds.x);
    }
    const bottom = landscape ? viewport.height : navigationBounds.y;
    // The scroll limit rounds to whole pixels even when the navbar height is fractional.
    const lastCardGap = bottom - (lastCard.y + lastCard.height);
    expect(Math.abs(lastCardGap - topGap)).toBeLessThan(1);
  });
}

// A browser can scroll the gallery and move the navbar as its viewport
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
    const layout = page.locator('#app-layout');
    const controls = page.locator('main h1, main input, nav a');
    const before = await controlLayout(controls);
    await search.click();
    await page.setViewportSize({ width, height: visibleHeight });
    await expect(layout).toHaveCSS('height', `${visibleHeight}px`);
    await search.fill('Lake District');
    await search.scrollIntoViewIfNeeded();
    await expect(search).toBeInViewport({ ratio: 1 });
    await expect(page.getByRole('article')).toHaveCount(1);
    expect(await controlLayout(controls)).toEqual(before);

    const status = page.getByRole('status');
    for (const query of ['W'.repeat(50), 'W'.repeat(250)]) {
      await search.fill(query);
      await expect(search).toHaveValue(query);
      await expect(status).toBeVisible();
      await expect(status).toHaveText(
        'No national parks found. Try another search.',
      );
      expect(await controlLayout(controls)).toEqual(before);
      expect(
        await page
          .locator('#app-page')
          .evaluate((element) => element.scrollWidth - element.clientWidth),
      ).toBe(0);
    }
    await page.setViewportSize({ width, height });
    await search.blur();
    expect(await controlLayout(controls)).toEqual(before);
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
    const layout = page.locator('#app-layout');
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
    await expect(layout).toHaveCSS('height', `${halfway}px`);
    expect(await controlLayout(gallery)).toEqual(before);
    await page.setViewportSize({ width, height });
    await expect(layout).toHaveCSS('height', `${height}px`);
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
