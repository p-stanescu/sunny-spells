import type { Page } from '@playwright/test';

export async function readRenderedParkIds(
  page: Page,
  layerId: string,
): Promise<string[] | undefined> {
  const actualParkIds = await page.evaluate((boundaryLayerId) => {
    const map = globalThis.__mapPageE2EMap;

    const renderedBoundaries = map?.queryRenderedFeatures({
      layers: [boundaryLayerId],
    });

    const parkIds = renderedBoundaries?.map(({ properties }) => properties.id);

    return parkIds;
  }, layerId);

  return actualParkIds;
}
