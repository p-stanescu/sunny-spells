import { expect, type Page } from '@playwright/test';

export async function openMapFromHome(page: Page): Promise<void> {
  const mapLink = page.getByRole('link', { name: 'Map', exact: true });

  const mapCanvas = page.locator('.maplibregl-canvas');

  await mapLink.click();
  await expect(page).toHaveURL(/\/map$/);
  await expect(mapCanvas).toBeVisible();
}
