import { expect, test } from '@playwright/test';

for (const width of [320, 390, 430]) {
  test(`map fills the viewport with controls above navigation at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 932 });
    await page.goto('/map');
    await expect(page.locator('.maplibregl-canvas')).toBeVisible();
    const control = page.locator('.maplibregl-ctrl-group button').first();
    await expect(control).toBeVisible();
    const controlBounds = await control.boundingBox();
    expect(controlBounds?.height).toBeCloseTo(28, 1);
    const mapBounds = await page.locator('.maplibregl-canvas').boundingBox();
    expect(mapBounds).not.toBeNull();
    const navigationBounds = await page.getByRole('navigation').boundingBox();
    expect(navigationBounds).not.toBeNull();
    if (mapBounds && navigationBounds) {
      expect(mapBounds.height).toBe(932);
      expect(controlBounds!.y + controlBounds!.height).toBeLessThan(
        navigationBounds.y,
      );
    }
  });
}

test('landscape iPhone fills the screen and leaves room on both sides of the sidebar', async ({
  page,
}) => {
  const viewport = { width: 844, height: 330 };
  await page.setViewportSize(viewport);
  const session = await page.context().newCDPSession(page);
  await session.send('Emulation.setSafeAreaInsetsOverride', {
    insets: { left: 47, right: 47, bottom: 21 },
  });
  await page.goto('/home');
  const banner = page.getByRole('img', { name: /^Two hikers/ });
  const navigation = page.getByRole('navigation');
  const bounds = await navigation.boundingBox();
  const image = await banner.boundingBox();
  const rightGap = viewport.width - bounds!.x - bounds!.width;
  expect(image!.x).toBe(0);
  expect(rightGap).toBe(8);
  expect(bounds!.x - image!.x - image!.width).toBeCloseTo(rightGap, 0);

  await page.goto('/map');
  const canvas = page.locator('.maplibregl-canvas');
  await expect(canvas).toBeVisible();
  expect(await canvas.boundingBox()).toEqual({ x: 0, y: 0, ...viewport });
  expect(await navigation.boundingBox()).toEqual(bounds);
  const zoom = await page
    .getByRole('button', { name: 'Zoom out' })
    .boundingBox();
  expect(zoom!.x).toBeGreaterThanOrEqual(47);
  expect(zoom!.y + zoom!.height).toBeLessThanOrEqual(viewport.height - 21);
});
