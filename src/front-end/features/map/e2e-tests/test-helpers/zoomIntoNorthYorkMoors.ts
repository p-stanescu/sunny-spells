import type { Page } from '@playwright/test';
import { northYorkMoors } from '../../../../../back-end/application/geo-location-data/national-parks/northYorkMoors.ts';
import { waitForMapZoom } from './waitForMapZoom.ts';

export async function zoomIntoNorthYorkMoors(page: Page): Promise<void> {
  const parkCoordinate = northYorkMoors.points[0].coordinate;

  const mapCanvas = page.locator('.maplibregl-canvas');

  for (let zoomStep = 0; zoomStep < 4; zoomStep += 1) {
    const { position, expectedZoom } = await page.evaluate(({ lon, lat }) => {
      const map = globalThis.__mapPageE2EMap!;

      const position = map.project([lon, lat]);

      const zoomTarget = { position, expectedZoom: map.getZoom() + 1 };

      return zoomTarget;
    }, parkCoordinate);

    await mapCanvas.dblclick({ position });
    await waitForMapZoom(page, expectedZoom);
  }
}
