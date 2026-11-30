import type { Page } from '@playwright/test';

export async function waitForMapToFinishRendering(page: Page): Promise<void> {
  const mapHasFinishedRendering = (): boolean => {
    const map = globalThis.__mapPageE2EMap;

    if (map === undefined) {
      return false;
    }

    const mapStyleIsLoaded = map.isStyleLoaded();

    const mapTilesAreLoaded = map.areTilesLoaded();

    const boundarySource = map.getSource('national-park-boundaries');

    const boundarySourceIsAvailable = boundarySource !== undefined;

    const temperatureSource = map.getSource('weather-points');

    const temperatureSourceIsAvailable = temperatureSource !== undefined;

    if (!mapStyleIsLoaded) {
      return false;
    }

    if (!mapTilesAreLoaded) {
      return false;
    }

    if (!boundarySourceIsAvailable) {
      return false;
    }

    if (!temperatureSourceIsAvailable) {
      return false;
    }

    return true;
  };

  await page.waitForFunction(mapHasFinishedRendering);

  const renderSettlingDuration = 250;

  await page.waitForTimeout(renderSettlingDuration);
}
