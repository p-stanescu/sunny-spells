import { expect, type Page } from '@playwright/test';

export async function waitForMapZoom(
  page: Page,
  expectedZoom: number,
): Promise<void> {
  const expectedMapView = {
    zoom: expect.closeTo(expectedZoom, 5),
    cameraIsMoving: false,
    tilesAreLoaded: true,
  };

  await expect
    .poll(() =>
      page.evaluate(() => {
        const map = globalThis.__mapPageE2EMap;

        const actualMapView = {
          zoom: map?.getZoom(),
          cameraIsMoving: map?.isMoving(),
          tilesAreLoaded: map?.areTilesLoaded(),
        };

        return actualMapView;
      }),
    )
    .toEqual(expectedMapView);
}
