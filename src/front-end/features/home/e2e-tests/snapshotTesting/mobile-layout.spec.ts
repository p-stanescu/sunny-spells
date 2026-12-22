import { expect, test, type Locator, type Page } from '@playwright/test';

import { openMap } from '../../../map/e2e-tests/snapshotTesting/test-helpers/openMap.ts';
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
  { width: 952, height: 427 },
  { width: 768, height: 1024 },
  { width: 1032, height: 1376 },
  { width: 1024, height: 768 },
  { width: 1180, height: 820 },
  { width: 1280, height: 900 },
  { width: 1376, height: 1032 },
  { width: 1392, height: 905 },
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

  if (width > height) {
    expect(bounds.x).toBeGreaterThan(width / 2);
    expect(bounds.height).toBeGreaterThan(bounds.width);
    expect(width - bounds.x - bounds.width).toBeLessThanOrEqual(16);
    expect(bounds.y + bounds.height / 2).toBeCloseTo(height / 2, 0);
  } else {
    expect(bounds.height).toBeLessThanOrEqual(width <= 600 ? 100 : 112);
    expect(bounds.width).toBeCloseTo(width * 0.94, 0);
    expect(bounds.x).toBeCloseTo((width - bounds.width) / 2, 0);
    expect(bounds.y + bounds.height).toBeCloseTo(height - 16, 0);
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
  const header = await page.locator('main header').boundingBox();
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
  if (navbar.width > navbar.height) {
    expect(dots.y + dots.height).toBeLessThan(navbar.y);
  }
  const bottom = await page
    .getByRole('main')
    .evaluate((main) => main.getBoundingClientRect().bottom);
  // The scroll limit rounds to whole pixels, but the controls can land between pixels.
  const dotsToBottom = bottom - (dots.y + dots.height);
  expect(Math.abs(dotsToBottom - cardToDots)).toBeLessThan(1);
}

async function expectCardLayout(
  card: Locator,
  horizontal: boolean,
): Promise<void> {
  const photo = await card.getByRole('img').boundingBox();
  const summary = await card.locator(':scope > div').boundingBox();
  if (!photo || !summary) throw new Error('Park card is not visible');

  const name = await card.getByRole('heading').boundingBox();
  const place = await card.getByText(/^Near /).boundingBox();
  const distance = await card.getByText(/miles? away$/).boundingBox();
  const temperature = await card
    .getByLabel(/^Current temperature/)
    .boundingBox();
  if (!name || !place || !distance || !temperature)
    throw new Error('Park details are not visible');

  expect(place.x).toBeCloseTo(name.x, 0);
  expect(place.y).toBeGreaterThan(name.y + name.height);
  expect(distance.y).toBeGreaterThan(place.y + place.height);
  expect(temperature.x).toBeGreaterThan(distance.x + distance.width);
  expect(temperature.y + temperature.height).toBeCloseTo(
    distance.y + distance.height,
    0,
  );

  if (horizontal) {
    expect(summary.x).toBeGreaterThan(photo.x + photo.width);
    expect(photo.width).toBeCloseTo(2 * summary.width, 0);
    expect(name.y).toBeCloseTo(photo.y, 0);
    expect(place.y - name.y - name.height).toBeLessThan(name.height);
    expect(temperature.y + temperature.height).toBeCloseTo(
      photo.y + photo.height,
      0,
    );
  } else {
    expect(summary.y).toBeGreaterThanOrEqual(photo.y + photo.height);
    expect(photo.height).toBeGreaterThanOrEqual((photo.width * 2) / 3 - 1);
  }
}

async function expectHomeLayout(
  page: Page,
  width: number,
  height: number,
): Promise<void> {
  const selectors = page.getByLabel('Choose carousel slide');
  if (width > height) await expectBannerEdges(page);
  if (width >= 960 && width > height) {
    await expectParkGrid(page);
    return;
  }
  await expect(selectors).toBeVisible();
  await expectCardLayout(page.getByRole('article').first(), width > height);

  const scroller = page.locator('#app-page');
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
}

async function expectBannerEdges(page: Page): Promise<void> {
  const banner = page.getByRole('img', { name: /^Two hikers/ });
  const bounds = await banner.boundingBox();
  expect(bounds!.y).toBeCloseTo(0, 0);
  expect(bounds!.x + bounds!.width).toBeCloseTo(page.viewportSize()!.width, 0);
  await expect(banner).toHaveCSS('border-top-right-radius', '0px');
  await expect(banner).toHaveCSS('border-bottom-right-radius', '0px');
  await expect(banner).toHaveCSS('border-top-left-radius', '0px');
  await expect(banner).toHaveCSS('border-bottom-left-radius', '24px');
}

test('the home banner grows with width and moves beside the heading on a portrait tablet', async ({
  page,
}) => {
  await mockMapWeatherData(page);
  await page.goto('/home');
  const banner = page.getByRole('img', { name: /^Two hikers/ });
  const intro = page.locator('main header');

  for (const { width, height, bannerHeight } of [
    { width: 280, height: 568, bannerHeight: 64 },
    { width: 320, height: 568, bannerHeight: 70.4 },
    { width: 375, height: 667, bannerHeight: 82.5 },
    { width: 390, height: 844, bannerHeight: 85.8 },
    { width: 390, height: 620, bannerHeight: 85.8 },
    { width: 412, height: 924, bannerHeight: 90.64 },
    { width: 767, height: 1024, bannerHeight: 144 },
  ]) {
    await page.setViewportSize({ width, height });
    const photo = await banner.boundingBox();
    expect(photo!.width).toBe(width);
    expect(photo!.height).toBeCloseTo(bannerHeight, 0);
    expect((await intro.boundingBox())!.y).toBeCloseTo(photo!.height, 0);
  }

  await page.setViewportSize({ width: 768, height: 1024 });
  await expectBannerEdges(page);
  const heading = await intro.boundingBox();
  const photo = await banner.boundingBox();
  expect(photo!.x).toBeCloseTo(heading!.x + heading!.width, 0);
  expect(photo!.y).toBe(heading!.y);
  await expect(page.getByLabel('Choose carousel slide')).toBeVisible();

  await page.addStyleTag({ content: 'html { font-size: 200%; }' });
  await expectNoContentOverflow(page);
});

async function expectParkGrid(page: Page): Promise<void> {
  await expect(page.getByLabel('Choose carousel slide')).toBeHidden();
  const cards = page.getByRole('article');
  await expect(cards).toHaveCount(3);
  const bounds = await cards.evaluateAll((elements) =>
    elements.map((element) => {
      const card = element.getBoundingClientRect();
      return {
        x: card.x,
        y: card.y,
        right: card.right,
      };
    }),
  );
  for (const [index, card] of bounds.entries()) {
    expect(card.y).toBeCloseTo(bounds[0].y, 0);
    if (index > 0) expect(card.x).toBeGreaterThan(bounds[index - 1].right);
  }
  const navigation = await page.getByRole('navigation').boundingBox();
  expect(bounds[0].x).toBeGreaterThan(0);
  expect(bounds[2].right).toBeLessThan(navigation!.x);

  for (const card of await cards.all()) {
    await expect(card).toBeInViewport({ ratio: 1 });
    await expectCardLayout(card, false);
  }
  const cardBottom = await cards
    .last()
    .evaluate((element) => element.getBoundingClientRect().bottom);
  expect(page.viewportSize()!.height - cardBottom).toBeCloseTo(16, 0);
}

for (const destination of ['National Parks', 'Map']) {
  test(`opening ${destination} from scrolled Home keeps both edges visible at the phone breakpoint`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 737 });
    await mockMapWeatherData(page);
    await page.goto('/home');
    await expect(page.getByRole('article')).toHaveCount(3);
    const scroller = page.locator('#app-page');
    await scroller.evaluate((element) => {
      element.scrollTop = element.scrollHeight;
    });
    expect(
      await scroller.evaluate((element) => element.scrollTop),
    ).toBeGreaterThan(0);

    const navigation = page.getByRole('navigation');
    const link = navigation.getByRole('link', {
      name: destination,
      exact: true,
    });
    await link.click();
    await expect(link).toHaveAttribute('aria-current', 'page');
    await expect(page.locator('html:active-view-transition')).toHaveCount(0);

    // The browser bars can expand after following a link in portrait.
    await page.setViewportSize({ width: 390, height: 664 });
    await expect(scroller).toHaveJSProperty('scrollTop', 0);
    const main = await page.getByRole('main').boundingBox();
    expect(main!.y).toBeCloseTo(0, 0);
    await expect(navigation).toBeInViewport({ ratio: 1 });
    await navigation.getByRole('link', { name: 'Home' }).click();
    await expect(page).toHaveURL('/home');
  });
}

for (const route of ['map', 'national-parks']) {
  test(`navbar stays visible returning from ${route} to Home without location at the phone breakpoint`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 737 });
    await mockMapWeatherData(page);
    await page.addInitScript(() => {
      navigator.geolocation.getCurrentPosition = (_success, error): void => {
        error?.({
          code: 2,
          message: 'Location unavailable',
          PERMISSION_DENIED: 1,
          POSITION_UNAVAILABLE: 2,
          TIMEOUT: 3,
        });
      };
    });
    await page.goto(`/${route}`);
    const navigation = page.getByRole('navigation', {
      name: 'Primary navigation',
    });

    // Pause halfway through the real fade. The DOM stays visible even if WebKit skips painting it.
    await page.addStyleTag({
      content: `::view-transition-old(root), ::view-transition-new(root) {
        animation-play-state: paused;
        animation-delay: -50ms;
      }`,
    });
    await navigation.getByRole('link', { name: 'Home' }).click();
    await expect(
      page.getByRole('alert', { name: 'Location is unavailable' }),
    ).toBeVisible();
    const bounds = await navigation.boundingBox();
    if (!bounds) throw new Error('Navigation is not visible');
    const { x, y, width, height } = bounds;
    await expect(page).toHaveScreenshot('return-home-navbar.png', {
      // Exclude the changing map tiles outside the rounded corners.
      clip: { x: x + 8, y: y + 8, width: width - 16, height: height - 16 },
      animations: 'allow',
    });
    await expect(page.locator('html:active-view-transition')).toHaveCount(1);
  });
}

function fontSize(text: Locator): Promise<string> {
  return text.evaluate((element) => getComputedStyle(element).fontSize);
}

async function expectFontSize(text: Locator, pixels: number): Promise<void> {
  expect(parseFloat(await fontSize(text))).toBeCloseTo(pixels);
}

const pageHeadingColor = 'rgb(36, 60, 50)';
const secondaryColor = 'rgb(82, 97, 88)';

async function expectCardTitle(title: Locator): Promise<void> {
  await expect(title).toHaveCSS('font-weight', '700');
  await expect(title).toHaveCSS('color', secondaryColor);
}

async function expectParkDetails(
  card: Locator,
): Promise<{ size: string; lineHeight: string }> {
  const distance = card.getByText(/miles? away$/);
  const temperature = card.getByLabel(/^Current temperature/);
  const place = card.getByText(/^Near /);
  const size = await fontSize(distance);
  const lineHeight = await distance.evaluate(
    (element) => getComputedStyle(element).lineHeight,
  );

  await expect(distance).toHaveCSS('font-weight', '400');
  await expect(temperature).toHaveCSS('font-weight', '400');
  await expect(temperature).toHaveCSS('font-size', size);
  await expect(temperature).toHaveCSS('line-height', lineHeight);
  await expect(place).toHaveCSS('font-size', size);
  await expect(place).toHaveCSS('color', secondaryColor);
  return { size, lineHeight };
}

for (const { name, width, height } of [
  { name: 'phone', width: 390, height: 844 },
  { name: 'small tablet', width: 1024, height: 768 },
  { name: 'large tablet', width: 1376, height: 1032 },
]) {
  test(`Home and National Parks share a type scale on a ${name}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await mockMapWeatherData(page);
    await page.goto('/home');

    const home = page.getByRole('heading', {
      level: 1,
      name: 'National parks near you',
    });
    const card = page.getByRole('article').first();
    const parkName = card.getByRole('heading', { level: 2 });
    const titleSize = await fontSize(home);
    const parkSize = await fontSize(parkName);
    const bodySize = await fontSize(page.locator('body'));
    const details = await expectParkDetails(card);

    await expect(home).toHaveCSS('color', pageHeadingColor);
    await expect(home).toHaveCSS('font-weight', '700');
    await expect(page.locator('main header p')).toHaveCSS(
      'text-wrap',
      'balance',
    );
    await expectCardTitle(parkName);
    expect(parseFloat(details.size)).toBeLessThan(parseFloat(bodySize));

    await page.goto('/national-parks');
    const gallery = page.getByRole('heading', {
      level: 1,
      name: 'National Parks',
      exact: true,
    });
    await expect(gallery).toHaveCSS('font-size', titleSize);
    await expect(gallery).toHaveCSS('color', pageHeadingColor);
    await expect(gallery).toHaveCSS('font-weight', '700');
    await expect(parkName).toHaveCSS('font-size', parkSize);
    await expectCardTitle(parkName);
    const description = card.locator('p');
    await expect(description).toHaveCSS('font-size', details.size);
    await expect(description).toHaveCSS('color', secondaryColor);
    await expect(description).toHaveCSS('line-height', details.lineHeight);
    const search = page.getByRole('searchbox');
    await expect(search).toHaveCSS('font-size', bodySize);
    expect(
      await search.evaluate(
        (input) => getComputedStyle(input, '::placeholder').fontSize,
      ),
    ).toBe(bodySize);
  });
}

test('text scales with viewport width from phone to tablet to desktop', async ({
  page,
}) => {
  await mockMapWeatherData(page);
  await page.goto('/home');
  const heading = page.getByRole('heading', {
    name: 'National parks near you',
  });
  const card = page.getByRole('article').first();
  const label = page.getByRole('navigation').getByText('Home');

  for (const size of [
    { width: 320, heading: 28, title: 20, body: 18, small: 16 },
    { width: 400, heading: 28, title: 20, body: 18, small: 16 },
    { width: 900, heading: 37.8, title: 22.5, body: 18.9, small: 17.1 },
    { width: 1400, heading: 48, title: 26, body: 20, small: 18 },
    { width: 1920, heading: 48, title: 26, body: 20, small: 18 },
  ]) {
    await page.setViewportSize({ width: size.width, height: 960 });
    await expectFontSize(heading, size.heading);
    await expectFontSize(card.getByRole('heading'), size.title);
    await expectFontSize(page.locator('body'), size.body);
    await expectFontSize(label, size.small);
    await expectFontSize(card.getByText(/miles? away$/), size.small);
  }
});

test('tablet rotation restores the bottom navbar and carousel controls', async ({
  page,
  browserName,
}) => {
  await page.setViewportSize({ width: 820, height: 1180 });
  await mockMapWeatherData(page);
  await page.goto('/home');
  const secondDot = page.getByRole('button', { name: 'Show slide 2' });
  await secondDot.click();
  await expect(secondDot).toHaveAttribute('aria-current', 'true');

  await page.setViewportSize({ width: 1180, height: 820 });
  await expectParkGrid(page);
  await expectNavigationLayout(page, 1180, 820);
  // Hidden pagination must also be absent from keyboard navigation.
  await page.getByRole('link', { name: 'National Parks', exact: true }).focus();
  await page.keyboard.press(
    browserName === 'webkit' ? 'Alt+Shift+Tab' : 'Shift+Tab',
  );
  await page.keyboard.press(
    browserName === 'webkit' ? 'Alt+Shift+Tab' : 'Shift+Tab',
  );
  await expect(
    page.getByRole('link', { name: 'Home', exact: true }),
  ).toBeFocused();
  await page.keyboard.press(
    browserName === 'webkit' ? 'Alt+Shift+Tab' : 'Shift+Tab',
  );
  await expect(page.getByRole('button', { name: /^Show slide/ })).toHaveCount(
    0,
  );

  await page.setViewportSize({ width: 820, height: 1180 });
  await expect(secondDot).toBeVisible();
  await expectNavigationLayout(page, 820, 1180);
  await secondDot.focus();
  await page.keyboard.press('Enter');
  await expect(secondDot).toHaveAttribute('aria-current', 'true');
  await expect(page.getByRole('article', { name: '2 of 3' })).toBeInViewport();
});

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
    await expect(page.getByRole('article')).toHaveCount(3);
    await loadImages(page);
    await expectNavigationLayout(page, width, height);

    await expectHomeLayout(page, width, height);
    if (width === 667) {
      await expect(page).toHaveScreenshot(`home-${width}x${height}.png`);
    }

    for (const label of ['Home', 'Map', 'National Parks']) {
      const link = navigation.getByRole('link', { name: label, exact: true });
      await link.click();
      await expect(link).toHaveAttribute('aria-current', 'page');
      await expect(navigation.locator('[aria-current="page"]')).toHaveCount(1);
      await expect(navigation).toBeInViewport({ ratio: 1 });
      await expect(link).toHaveCSS('color', 'rgb(36, 60, 50)');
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

const breakpointViewports = [
  { width: 500, height: 900, grid: false },
  { width: 501, height: 900, grid: false },
  { width: 600, height: 900, grid: false },
  { width: 601, height: 900, grid: false },
  { width: 844, height: 500, grid: false, horizontal: true },
  { width: 844, height: 501, grid: false, horizontal: true },
  { width: 960, height: 1440, grid: false },
  { width: 1440, height: 960, grid: true },
  { width: 959, height: 540, grid: false, horizontal: true },
  { width: 960, height: 540, grid: true },
  { width: 1023, height: 768, grid: true },
  { width: 1024, height: 768, grid: true },
  { width: 1024, height: 599, grid: true },
  { width: 1024, height: 600, grid: true },
];

async function expectNoContentOverflow(page: Page): Promise<void> {
  const overflow = await page
    .locator('#app-page')
    .evaluate((element) => element.scrollWidth - element.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
}

const textOverrides = [
  { name: '200% font size', content: 'html { font-size: 200%; }' },
  {
    name: 'custom spacing',
    content: `* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; }
              p { margin-bottom: 2em !important; }`,
  },
];

for (const route of ['home', 'national-parks']) {
  for (const { name, content } of textOverrides) {
    test(`${route} reflows at 320px with larger text (${name})`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: 320, height: 568 });
      await mockMapWeatherData(page);
      await page.goto(`/${route}`);
      await page.addStyleTag({ content });
      const cards = page.getByRole('article');
      await expect(cards.first()).toBeVisible();
      await expectNoContentOverflow(page);
      const overflowingCards = await cards.evaluateAll((elements) =>
        elements
          .filter(
            (card) =>
              card.scrollWidth > card.clientWidth + 1 ||
              card.scrollHeight > card.clientHeight + 1,
          )
          .map((card) => card.querySelector('h2')?.textContent),
      );
      expect(overflowingCards).toEqual([]);
    });
  }
}

test('distance and temperature stack at 320px with larger text', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await mockMapWeatherData(page);
  await page.goto('/home');
  await page.addStyleTag({ content: 'html { font-size: 200%; }' });
  const card = page.getByRole('article').first();
  const distance = card.getByText('Less than 1 mile away');
  await distance.scrollIntoViewIfNeeded();
  await expect(distance).toBeInViewport({ ratio: 1 });
  const place = await card.getByText(/^Near /).boundingBox();
  const label = await distance.boundingBox();
  const temperature = await card
    .getByLabel(/^Current temperature/)
    .boundingBox();
  expect(label!.y).toBeGreaterThanOrEqual(place!.y + place!.height);
  expect(temperature!.y).toBeGreaterThanOrEqual(label!.y + label!.height);
});

async function loadImages(page: Page): Promise<void> {
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(
      Array.from(document.images, async (image) => {
        image.loading = 'eager';
        await image.decode();
      }),
    );
  });
}

for (const { width, height, grid, horizontal = false } of breakpointViewports) {
  for (const route of ['home', 'national-parks', 'map']) {
    test(`breakpoint ${route} at ${width} by ${height}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await mockMapWeatherData(page);
      if (route === 'map') await openMap(page, 'overview');
      else await page.goto(`/${route}`);
      if (route === 'home')
        await expect(page.getByRole('article')).toHaveCount(3);
      await loadImages(page);
      await expectNoContentOverflow(page);
      const navigation = page.getByRole('navigation');
      await expect(navigation).toHaveCSS('border-radius', '24px');
      if (route !== 'map') {
        const card = page.getByRole('article').first();
        await expect(card).toHaveCSS('border-radius', '24px');
        await expect(card.getByRole('img')).toHaveCSS('border-radius', '24px');
      }
      await expectNavigationLayout(page, width, height);
      if (route === 'home') {
        if (grid) await expectBannerEdges(page);
        await expect(page.getByLabel('Choose carousel slide')).toBeVisible({
          visible: !grid,
        });
        await expectCardLayout(page.getByRole('article').first(), horizontal);
      }
    });
  }
}

async function expectReadableCard(page: Page): Promise<void> {
  const card = page.getByRole('article').first();
  const summary = card.locator(':scope > div').last();
  await summary.scrollIntoViewIfNeeded();
  for (const text of await summary.locator(':scope > *').all()) {
    await expect(text).toBeInViewport({ ratio: 1 });
    const bounds = await text.boundingBox();
    const cardBounds = await card.boundingBox();
    expect(bounds!.x).toBeGreaterThan(cardBounds!.x);
    expect(bounds!.x + bounds!.width).toBeLessThan(
      cardBounds!.x + cardBounds!.width,
    );
    expect(
      await text.evaluate(
        (element) => element.scrollWidth - element.clientWidth,
      ),
    ).toBeLessThanOrEqual(1);
  }
  const distance = await card.getByText(/miles? away$/).boundingBox();
  const temperature = await card
    .getByLabel(/^Current temperature/)
    .boundingBox();
  if (temperature!.y < distance!.y + distance!.height) {
    expect(distance!.x + distance!.width).toBeLessThan(temperature!.x);
  } else {
    expect(temperature!.x).toBe(distance!.x);
  }
}

for (const { name, width, height, textSize } of [
  { name: 'phone long names', width: 375, height: 667, textSize: '100%' },
  { name: 'phone larger text', width: 390, height: 844, textSize: '200%' },
  { name: 'tablet long names', width: 1024, height: 768, textSize: '100%' },
  {
    name: 'small tablet larger text',
    width: 1024,
    height: 768,
    textSize: '200%',
  },
  {
    name: 'tablet portrait larger text',
    width: 768,
    height: 1024,
    textSize: '200%',
  },
  {
    name: 'tablet landscape larger text',
    width: 1376,
    height: 1032,
    textSize: '200%',
  },
]) {
  test(`${name} remain readable without horizontal scrolling`, async ({
    page,
    context,
  }) => {
    await page.setViewportSize({ width, height });
    await context.setGeolocation({ latitude: 56.1, longitude: -4.6 });
    await mockMapWeatherData(page);
    await page.goto('/home');
    await expect(
      page.getByRole('article').first().getByRole('heading'),
    ).toHaveText('Loch Lomond & The Trossachs');
    await page.addStyleTag({ content: `html { font-size: ${textSize}; }` });
    await loadImages(page);
    await expectNoContentOverflow(page);
    await expectReadableCard(page);
    if (name === 'phone larger text') {
      await expect(page).toHaveScreenshot('phone-larger-text.png');
    }
    const navigation = page.getByRole('navigation');
    for (const link of await navigation.getByRole('link').all()) {
      await expect(link).toBeInViewport({ ratio: 1 });
      expect(
        await link.evaluate(
          (element) => element.scrollWidth - element.clientWidth,
        ),
      ).toBeLessThanOrEqual(1);
    }
  });
}
