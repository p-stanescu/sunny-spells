import { expect, test } from '@playwright/test';
import { mockMapWeatherData } from '../test-helpers/mockMapWeatherData.ts';
import { openMap } from './test-helpers/openMap.ts';
import { waitForMapToFinishRendering } from './test-helpers/waitForMapToFinishRendering.ts';

test.use({
  geolocation: { latitude: 51.507351, longitude: -0.127758 },
  permissions: ['geolocation'],
});
test.beforeEach(async ({ page }) => {
  await mockMapWeatherData(page);
});

test.describe('Map page visual regression test cases', () => {
  test.beforeEach(async ({ page }) => {
    await openMap(page, 'detail');
  });

  test('matches the current readable map presentation', async ({ page }) => {
    await expect(
      page.getByLabel('Interactive map of UK national parks'),
    ).toHaveScreenshot('uk-map.png', {
      caret: 'hide',
    });
  });

  test('keeps temperatures inside pins and park names visible in the detailed mobile view', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() =>
      globalThis.__mapPageE2EMap?.jumpTo({ center: [-0.9, 54.35], zoom: 9 }),
    );
    await waitForMapToFinishRendering(page);
    const parkNames = await page.evaluate(() =>
      globalThis.__mapPageE2EMap
        ?.queryRenderedFeatures({ layers: ['national-park-boundaries-label'] })
        .map(({ properties }) => properties.name),
    );
    expect(parkNames).toContain('North York Moors');
    await expect(
      page.getByLabel('Interactive map of UK national parks'),
    ).toHaveScreenshot('named-weather-markers.png', { caret: 'hide' });
  });
});

for (const { name, width, height } of [
  { name: 'tablet-portrait', width: 1032, height: 1376 },
  { name: 'small-tablet-portrait', width: 768, height: 1024 },
  { name: 'tablet-landscape', width: 1376, height: 1032 },
  { name: 'small-tablet-landscape', width: 1024, height: 768 },
]) {
  test.describe(name, () => {
    test.use({ viewport: { width, height } });

    test('keeps the map, attribution and floating navigation visible', async ({
      page,
      browserName,
    }) => {
      await openMap(page, 'overview');
      const navigation = page.getByRole('navigation');
      const attribution = page.locator('.maplibregl-ctrl-attrib');
      await expect(navigation).toBeInViewport({ ratio: 1 });
      await expect(attribution).toBeInViewport();
      if (browserName === 'chromium' && name.startsWith('tablet-')) {
        await expect(page).toHaveScreenshot(`map-overview-${name}.png`);
      }
      await page.evaluate(() =>
        globalThis.__mapPageE2EMap?.jumpTo({ center: [-3.2, 55.2], zoom: 6 }),
      );
      await waitForMapToFinishRendering(page);
      await expect(navigation).toBeInViewport({ ratio: 1 });
      await expect(attribution).toBeInViewport();
    });
  });
}
