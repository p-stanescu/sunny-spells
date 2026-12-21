import { expect, test, type Locator } from '@playwright/test';

test('gallery header and cards switch to two columns at the 48rem breakpoint', async ({
  page,
}) => {
  await page.goto('/national-parks');
  const header = page.locator('main header');
  const grid = page.getByRole('main').getByRole('list');

  for (const { width, height, expectedColumns } of [
    { width: 390, height: 844, expectedColumns: 1 },
    { width: 767, height: 1024, expectedColumns: 1 },
    { width: 768, height: 390, expectedColumns: 2 },
    { width: 768, height: 1024, expectedColumns: 2 },
    { width: 952, height: 427, expectedColumns: 2 },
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
  test(`tablet gallery fits larger text in two columns at ${viewport.width} by ${viewport.height}`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto('/national-parks');
    const cards = page.getByRole('article');
    await expect(cards).toHaveCount(15);
    await page.addStyleTag({ content: 'html { font-size: 200% }' });
    const heading = await page.getByRole('heading', { level: 1 }).boundingBox();
    const search = await page.getByRole('searchbox').boundingBox();
    expect(search!.x).toBeGreaterThanOrEqual(heading!.x + heading!.width);
    expect((await cards.first().boundingBox())!.y).toBe(
      (await cards.nth(1).boundingBox())!.y,
    );
    const clippedCards = await cards.evaluateAll(
      (items) =>
        items.filter(
          (card) =>
            card.scrollWidth > card.clientWidth ||
            card.scrollHeight > card.clientHeight,
        ).length,
    );
    expect(clippedCards).toBe(0);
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
  test(`landscape photos have even insets and a 50vh cap at ${viewport.width} by ${viewport.height}`, async ({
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

    const inset = photoBounds.x - cardBounds.x;
    expect(inset).toBeGreaterThan(0);
    expect(photoBounds.y - cardBounds.y).toBeCloseTo(inset, 0);
    expect(photoBounds.width).toBeCloseTo(cardBounds.width - 2 * inset, 0);
    expect(photoBounds.height).toBeCloseTo(viewport.height / 2, 0);

    // Let Playwright capture the full card when it exceeds the fixed app viewport.
    await page.addStyleTag({ content: '#app-layout { position: static }' });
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
    } else {
      expect(lastCard.y + lastCard.height).toBeLessThan(navigationBounds.y);
    }
    const bottom = await page
      .getByRole('main')
      .evaluate((main) => main.getBoundingClientRect().bottom);
    const listMargin = await page
      .locator('main ul')
      .evaluate((list) => parseFloat(getComputedStyle(list).marginBottom));
    const lastCardGap = bottom - (lastCard.y + lastCard.height);
    expect(Math.abs(lastCardGap - listMargin - topGap)).toBeLessThan(1);
  });
}

// A browser can scroll the gallery and move the navbar as its viewport
// shrinks. The controls inside each should keep their size and spacing.
function controlLayout(elements: Locator): Promise<DOMRectInit[]> {
  return elements.evaluateAll((items) =>
    items.map((item) => {
      const { x, y, width, height } = item.getBoundingClientRect();
      const section = item.closest('main, nav')!;
      // Only the photo may resize when the viewport height changes.
      const photoHeight = item.matches('article')
        ? item.querySelector('img')!.getBoundingClientRect().height
        : 0;
      return {
        x,
        y: y - section.getBoundingClientRect().y,
        width,
        height: height - photoHeight,
      };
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
    const photo = page.getByRole('article').getByRole('img');
    async function checkGallery(viewportHeight: number): Promise<void> {
      const bounds = (await photo.boundingBox())!;
      const expectedHeight = Math.min(
        (bounds.width * 2) / 3,
        viewportHeight / 2,
      );
      expect(bounds.height).toBeCloseTo(expectedHeight, 0);
      expect(await controlLayout(gallery)).toEqual(before);
    }

    const navigation = page.getByRole('navigation');
    const layout = page.locator('#app-layout');
    const initialNavigation = await navigation.boundingBox();

    await page.setViewportSize({ width, height: visibleHeight });
    await search.scrollIntoViewIfNeeded();
    const openNavigation = await navigation.boundingBox();
    // iOS Done can blur the input before the viewport grows back to full height.
    await search.blur();
    expect(await navigation.boundingBox()).toEqual(openNavigation);
    await checkGallery(visibleHeight);

    const halfway = Math.round((visibleHeight + height) / 2);
    await page.setViewportSize({ width, height: halfway });
    await expect(layout).toHaveCSS('height', `${halfway}px`);
    await checkGallery(halfway);
    await page.setViewportSize({ width, height });
    await expect(layout).toHaveCSS('height', `${height}px`);
    expect(await navigation.boundingBox()).toEqual(initialNavigation);
    await checkGallery(height);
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
