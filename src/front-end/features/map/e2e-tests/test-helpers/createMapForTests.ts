import type { Map } from 'maplibre-gl';
import { createMap } from '../../create-map/createMap.ts';

function createMapForTests(mapContainer: HTMLDivElement): Map {
  const map = createMap(mapContainer);

  window.__geowright_maps = { main: map };
  // The snapshot tests still inspect MapLibre directly.
  globalThis.__mapPageE2EMap = map;

  map.on('remove', () => {
    if (window.__geowright_maps?.main === map) {
      delete window.__geowright_maps.main;
      globalThis.__mapPageE2EMap = undefined;
    }
  });

  return map;
}

export { createMapForTests as createMap };
