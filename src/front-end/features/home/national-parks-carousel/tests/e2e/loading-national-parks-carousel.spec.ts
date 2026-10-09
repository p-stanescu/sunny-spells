import { expect, test, type Locator } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.route(
    '**/r2-signed-url?asset=weather-data-cache',
    async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          url: '/sunny-spells/weather-cache',
          expiresAt: '2026-08-17T18:00:00.000Z',
        }),
      });
    },
  );
});

type ElementBounds = {
  x: number;
  y: number;
  width: number;
  height: number;
};

async function getFontSize(element: Locator): Promise<number> {
  return element.evaluate((renderedElement) => {
    const computedStyles = window.getComputedStyle(renderedElement);

    return Number.parseFloat(computedStyles.fontSize);
  });
}

async function getRequiredBounds(
  element: Locator,
  elementName: string,
): Promise<ElementBounds> {
  const elementBounds = await element.boundingBox();

  if (elementBounds === null) {
    throw new Error(`${elementName} bounds are unavailable`);
  }

  return elementBounds;
}

test('shows a readable loading card while nearby park data is being fetched', async ({
  context,
  page,
}) => {
  await context.grantPermissions(['geolocation'], {
    origin: 'http://127.0.0.1:4173',
  });

  await context.setGeolocation({
    latitude: 51.507351,
    longitude: -0.127758,
  });

  let finishWeatherRequest = (): void => {};

  const weatherRequestCanFinish = new Promise<void>((resolve) => {
    finishWeatherRequest = resolve;
  });

  await page.route('**/sunny-spells/weather-cache', async (route) => {
    await weatherRequestCanFinish;

    await route.fulfill({
      status: 500,
      contentType: 'application/json',
      body: JSON.stringify({
        ok: false,
        error: 'Weather data is unavailable',
      }),
    });
  });

  await page.setViewportSize({ width: 430, height: 932 });
  await page.goto('/home');

  const loadingCard = page.getByRole('status', {
    name: 'Loading nearby parks',
  });

  const loadingHeading = loadingCard.getByRole('heading', {
    name: 'Loading nearby parks',
  });

  const loadingDescription = loadingCard.getByText(
    'Fetching the latest conditions from the park service.',
  );

  const loadingSpinner = loadingCard.locator('[aria-hidden="true"]');

  await expect(loadingCard).toBeVisible();
  await expect(loadingCard).toHaveAttribute('aria-busy', 'true');
  await expect(loadingHeading).toBeVisible();
  await expect(loadingDescription).toBeVisible();
  await expect(loadingSpinner).toBeVisible();
  await expect(
    page.getByText('Finding nearby national parks…'),
  ).not.toBeAttached();

  const loadingCardBounds = await getRequiredBounds(
    loadingCard,
    'Loading card',
  );

  const loadingCardRightEdge = loadingCardBounds.x + loadingCardBounds.width;
  const loadingCardRightInset = 430 - loadingCardRightEdge;

  expect(loadingCardBounds.x).toBeGreaterThanOrEqual(10);
  expect(loadingCardRightEdge).toBeLessThanOrEqual(430);
  expect(
    Math.abs(loadingCardBounds.x - loadingCardRightInset),
  ).toBeLessThanOrEqual(1);

  const loadingHeadingFontSize = await getFontSize(loadingHeading);

  const loadingDescriptionFontSize = await getFontSize(loadingDescription);

  const loadingSpinnerBounds = await getRequiredBounds(
    loadingSpinner,
    'Loading spinner',
  );

  expect(loadingHeadingFontSize).toBeGreaterThanOrEqual(32);
  expect(loadingDescriptionFontSize).toBeGreaterThanOrEqual(20);
  expect(loadingSpinnerBounds.width).toBeGreaterThanOrEqual(80);
  expect(loadingSpinnerBounds.height).toBeGreaterThanOrEqual(80);

  finishWeatherRequest();
});

test('shows a readable error card without retrying a failed weather request', async ({
  context,
  page,
}) => {
  await context.grantPermissions(['geolocation'], {
    origin: 'http://127.0.0.1:4173',
  });

  await context.setGeolocation({
    latitude: 51.507351,
    longitude: -0.127758,
  });

  let weatherRequestCount = 0;

  await page.route('**/sunny-spells/weather-cache', async (route) => {
    weatherRequestCount += 1;

    await route.fulfill({
      status: 500,
      contentType: 'application/json',
      body: JSON.stringify({
        ok: false,
        error: 'Weather data is unavailable',
      }),
    });
  });

  await page.setViewportSize({ width: 430, height: 932 });
  await page.goto('/home');

  const errorCard = page.getByRole('alert', {
    name: 'Nearby park information is unavailable',
  });

  const errorHeading = errorCard.getByRole('heading', {
    name: 'Nearby park information is unavailable',
  });

  const errorDescription = errorCard.getByText(
    "We couldn't load the latest park conditions. Please try again shortly.",
  );

  await expect(errorCard).toBeVisible();
  await expect(errorHeading).toBeVisible();
  await expect(errorDescription).toBeVisible();
  await expect(
    page.getByRole('status', { name: 'Loading nearby parks' }),
  ).not.toBeAttached();

  expect(weatherRequestCount).toBe(1);

  const errorCardBounds = await getRequiredBounds(errorCard, 'Error card');

  const errorCardRightEdge = errorCardBounds.x + errorCardBounds.width;
  const errorCardRightInset = 430 - errorCardRightEdge;

  expect(errorCardBounds.x).toBeGreaterThanOrEqual(10);
  expect(errorCardRightEdge).toBeLessThanOrEqual(430);
  expect(Math.abs(errorCardBounds.x - errorCardRightInset)).toBeLessThanOrEqual(
    1,
  );

  const errorHeadingFontSize = await getFontSize(errorHeading);

  const errorDescriptionFontSize = await getFontSize(errorDescription);

  expect(errorHeadingFontSize).toBeGreaterThanOrEqual(32);
  expect(errorDescriptionFontSize).toBeGreaterThanOrEqual(20);
});
