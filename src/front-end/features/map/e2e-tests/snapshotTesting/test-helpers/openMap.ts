import { expect, type Page } from '@playwright/test';
import { captureMapLibreInstance } from './captureMapLibreInstance.ts';
import { waitForMapToFinishRendering } from './waitForMapToFinishRendering.ts';

export async function openMap(
  page: Page,
  view: 'overview' | 'detail',
): Promise<void> {
  await page.goto('/map');
  await expect(
    page.getByRole('main').getByLabel('Interactive map of UK national parks'),
  ).toBeVisible();
  await captureMapLibreInstance(page);
  if (view === 'detail') {
    await page.evaluate(() =>
      globalThis.__mapPageE2EMap?.jumpTo({ center: [-3.2, 55.2], zoom: 6 }),
    );
  }
  await waitForMapToFinishRendering(page);
}
