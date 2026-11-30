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
  await openMap(page, 'detail');
});

test.describe('Map page visual regression test cases', () => {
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
