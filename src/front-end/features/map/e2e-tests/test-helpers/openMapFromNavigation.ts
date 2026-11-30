import type { Page } from '@playwright/test';
import { openMapFromHome } from './openMapFromHome.ts';

export async function openMapFromNavigation(page: Page): Promise<void> {
  await page.addInitScript(() => {
    globalThis.__mapPageE2EEnabled = true;
  });

  await page.goto('/home');
  await openMapFromHome(page);
  await page.waitForFunction(() => {
    const boundaryLayer = globalThis.__mapPageE2EMap?.getLayer(
      'national-park-boundaries-outline',
    );

    const mapIsReady = boundaryLayer !== undefined;

    return mapIsReady;
  });
}
