import { expect, test } from '@playwright/test';

import { mockMapWeatherData } from '../test-helpers/mockMapWeatherData.ts';

test('The map fills the screen and its controls stay clear of the navbar', async ({
  page,
}) => {
  await mockMapWeatherData(page);
  await page.goto('/map');

  const viewport = page.viewportSize()!;

  const map = page.getByLabel('Interactive map of UK national parks');

  const canvas = map.locator('canvas');

  const navbar = page.getByRole('navigation', { name: 'Primary navigation' });

  const controls = map.locator('.maplibregl-ctrl-bottom-left');

  const attribution = map.locator('.maplibregl-ctrl-attrib');

  await expect(canvas).toBeVisible();
  const screen = { x: 0, y: 0, ...viewport };
  expect(await map.boundingBox()).toEqual(screen);
  expect(await canvas.boundingBox()).toEqual(screen);
  await expect(page.locator('#app-page')).toHaveJSProperty(
    'scrollHeight',
    viewport.height,
  );

  await expect(attribution).toBeInViewport({ ratio: 1 });
  expect((await attribution.boundingBox())!.y).toBeLessThanOrEqual(10);
  await expect(navbar).toBeInViewport({ ratio: 1 });
  await expect(controls).toBeInViewport({ ratio: 1 });

  const buttons = (await controls.boundingBox())!;

  const navigation = (await navbar.boundingBox())!;
  if (viewport.width > viewport.height) {
    expect(buttons.x + buttons.width).toBeLessThanOrEqual(navigation.x);
  } else {
    expect(buttons.y + buttons.height).toBeLessThanOrEqual(navigation.y);
  }
});
