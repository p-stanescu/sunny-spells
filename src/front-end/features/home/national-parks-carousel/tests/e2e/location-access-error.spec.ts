import {
  expect,
  test,
  type BrowserContext,
} from '@playwright/test';

const APPLICATION_ORIGIN = 'http://127.0.0.1:4173';

const responsiveViewports = [
  { name: 'small phone', width: 320, height: 568 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop', width: 1440, height: 1000 },
];

async function denyLocationPermission(
  context: BrowserContext,
): Promise<void> {
  await context.grantPermissions([], {
    origin: APPLICATION_ORIGIN,
  });
}

test('shows the location access card instead of the park carousel when location access is off', async ({
  context,
  page,
}) => {
  await denyLocationPermission(context);

  await page.goto('/home');

  await expect(
    page.getByRole('heading', { name: 'National parks near you' }),
  ).toBeVisible();

  const locationAccessCard = page.getByRole('alert', {
    name: 'Location access is off',
  });

  await expect(locationAccessCard).toBeVisible();
  await expect(
    locationAccessCard.getByText(
      "To see which national parks are near you, please grant the app permission to access your location. It's only used to sort the list, and never stored.",
    ),
  ).toBeVisible();
  await expect(locationAccessCard.locator('img')).toBeVisible();
  await expect(
    page.getByRole('region', { name: 'Nearby national park locations' }),
  ).not.toBeAttached();
  await expect(page.getByLabel('Choose carousel slide')).not.toBeAttached();
});

test('shows the location error card when permission is granted but the device location is unavailable', async ({
  context,
  page,
}) => {
  await context.grantPermissions(['geolocation'], {
    origin: 'http://127.0.0.1:4173',
  });

  const browserSession = await context.newCDPSession(page);

  await browserSession.send('Emulation.setGeolocationOverride', {});

  await page.goto('/home');

  const locationErrorCard = page.getByRole('alert', {
    name: 'Location is unavailable',
  });

  await expect(locationErrorCard).toBeVisible();
  await expect(
    locationErrorCard.getByText(
      'Your device could not provide its current location. Check that location services are enabled, then reload the app.',
    ),
  ).toBeVisible();
  await expect(
    page.getByText('Nearby park information is unavailable.'),
  ).not.toBeAttached();
  await expect(
    page.getByRole('region', { name: 'Nearby national park locations' }),
  ).not.toBeAttached();
  await expect(page.getByLabel('Choose carousel slide')).not.toBeAttached();
});

for (const viewport of responsiveViewports) {
  test(`keeps the location access card readable within the ${viewport.name} viewport`, async ({
    context,
    page,
  }) => {
    await denyLocationPermission(context);
    await page.setViewportSize(viewport);

    await page.goto('/home');

    const locationAccessCard = page.getByRole('alert', {
      name: 'Location access is off',
    });

    const locationAccessHeading = locationAccessCard.getByRole('heading', {
      name: 'Location access is off',
    });

    const locationAccessDescription = locationAccessCard.getByText(
      "To see which national parks are near you, please grant the app permission to access your location. It's only used to sort the list, and never stored.",
    );

    await expect(locationAccessCard).toBeVisible();
    await expect(locationAccessHeading).toBeVisible();
    await expect(locationAccessDescription).toBeVisible();

    const cardBounds = await locationAccessCard.boundingBox();

    expect(cardBounds).not.toBeNull();

    if (cardBounds === null) {
      throw new Error('Location access card bounds are unavailable');
    }

    const cardRightEdge = cardBounds.x + cardBounds.width;

    const cardRightInset = viewport.width - cardRightEdge;

    expect(cardBounds.x).toBeGreaterThanOrEqual(10);
    expect(cardRightEdge).toBeLessThanOrEqual(viewport.width);
    expect(Math.abs(cardBounds.x - cardRightInset)).toBeLessThanOrEqual(1);

    const headingFontSize = await locationAccessHeading.evaluate((heading) => {
      const computedStyles = window.getComputedStyle(heading);

      return Number.parseFloat(computedStyles.fontSize);
    });

    const descriptionFontSize = await locationAccessDescription.evaluate(
      (description) => {
        const computedStyles = window.getComputedStyle(description);

        return Number.parseFloat(computedStyles.fontSize);
      },
    );

    expect(headingFontSize).toBeGreaterThanOrEqual(32);
    expect(descriptionFontSize).toBeGreaterThanOrEqual(20);
  });
}
