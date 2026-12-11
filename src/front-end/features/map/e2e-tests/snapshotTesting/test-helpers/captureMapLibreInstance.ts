import { expect, type Page } from '@playwright/test';

export async function captureMapLibreInstance(page: Page): Promise<void> {
  await expect(page.locator('.maplibregl-canvas')).toBeVisible();
  // Vite's browser-test wrapper exposes the live map in every browser engine.
  await page.waitForFunction(
    () => globalThis.__mapPageE2EMap?.getCanvas().isConnected === true,
  );
}
