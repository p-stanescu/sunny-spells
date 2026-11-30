import { expect, test, type Page } from '@playwright/test';
import { waitForMapZoom } from './test-helpers/waitForMapZoom.ts';
import { mockMapWeatherData } from './test-helpers/mockMapWeatherData.ts';
import { openMapFromNavigation } from './test-helpers/openMapFromNavigation.ts';

async function swipeMapToTheRight(page: Page): Promise<void> {
  const mapCanvas = page.locator('.maplibregl-canvas');

  const testSwipe = await mapCanvas.evaluate((canvas) => {
    const { left, top, width, height } = canvas.getBoundingClientRect();

    const swipeCoordinates = {
      x: left + width * 0.25,
      y: top + height / 2,
      xDistance: width * 0.5,
    };

    return swipeCoordinates;
  });

  const touchSession = await page.context().newCDPSession(page);

  // Send touch input through Chromium so MapLibre handles the finger gesture.
  try {
    await touchSession.send('Input.synthesizeScrollGesture', {
      ...testSwipe,
      gestureSourceType: 'touch',
      speed: 500,
      preventFling: true,
    });
  } finally {
    await touchSession.detach();
  }
}

test.use({
  geolocation: { latitude: 51.507351, longitude: -0.127758 },
  permissions: ['geolocation'],
});
test.beforeEach(async ({ page }) => {
  await mockMapWeatherData(page);
});

test.describe('Basic controls', () => {
  test('lets the user zoom in and return to the original zoom using the buttons', async ({
    page,
  }) => {
    await openMapFromNavigation(page);

    const initialZoom = await page.evaluate(() =>
      globalThis.__mapPageE2EMap!.getZoom(),
    );

    const expectedZoomAfterZoomingIn = initialZoom + 1;

    const zoomInButton = page.getByRole('button', {
      name: 'Zoom in',
      exact: true,
    });

    const zoomOutButton = page.getByRole('button', {
      name: 'Zoom out',
      exact: true,
    });

    await zoomInButton.click();
    await waitForMapZoom(page, expectedZoomAfterZoomingIn);

    await zoomOutButton.click();
    await waitForMapZoom(page, initialZoom);
  });

  test.describe('touch navigation', () => {
    test.use({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
    });

    test('lets the user swipe the map with a finger to explore another area', async ({
      page,
    }) => {
      await openMapFromNavigation(page);

      const initialLongitude = await page.evaluate(
        () => globalThis.__mapPageE2EMap!.getCenter().lng,
      );

      await swipeMapToTheRight(page);

      await expect
        .poll(() =>
          page.evaluate(() => globalThis.__mapPageE2EMap!.getCenter().lng),
        )
        .toBeLessThan(initialLongitude);
    });
  });
});
