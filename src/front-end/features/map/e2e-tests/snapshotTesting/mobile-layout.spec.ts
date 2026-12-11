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
