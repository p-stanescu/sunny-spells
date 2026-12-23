import type { Map } from 'maplibre-gl';
import { createMap } from '../../create-map/createMap.ts';

/*
Geowright needs access to the real MapLibre instance to inspect the map.
Vite uses this wrapper only for browser tests, keeping test access out of
application code. Calling createMap preserves the same controls, label
styles and temperature marker setup that users get.
*/
function createMapForTests(mapContainer: HTMLDivElement): Map {
  const map = createMap(mapContainer);

  window.__geowright_maps = { main: map };

  map.on('remove', () => {
    if (window.__geowright_maps?.main === map) {
      delete window.__geowright_maps.main;
    }
  });

  return map;
}

export { createMapForTests as createMap };
