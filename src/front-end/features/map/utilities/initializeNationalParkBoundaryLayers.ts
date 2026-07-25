import type maplibregl from 'maplibre-gl';

import { createEmptyNationalParkBoundaryFeatureCollection } from './createEmptyNationalParkBoundaryFeatureCollection.ts';

const NATIONAL_PARK_BOUNDARIES_SOURCE_ID = 'national-park-boundaries';

export function initializeNationalParkBoundaryLayers(
  map: maplibregl.Map,
): void {
  if (map.getSource(NATIONAL_PARK_BOUNDARIES_SOURCE_ID)) {
    return;
  }

  map.addSource(NATIONAL_PARK_BOUNDARIES_SOURCE_ID, {
    type: 'geojson',
    data: createEmptyNationalParkBoundaryFeatureCollection(),
  });

  map.addLayer({
    id: 'national-park-boundaries-fill',
    type: 'fill',
    source: NATIONAL_PARK_BOUNDARIES_SOURCE_ID,
    paint: {
      'fill-color': '#6f8f63',
      'fill-opacity': 0.18,
    },
  });

  map.addLayer({
    id: 'national-park-boundaries-outline',
    type: 'line',
    source: NATIONAL_PARK_BOUNDARIES_SOURCE_ID,
    paint: {
      'line-color': '#1f5f2a',
      'line-opacity': 1,
      'line-width': ['interpolate', ['linear'], ['zoom'], 5, 3, 10, 5],
    },
    layout: {
      'line-cap': 'round',
      'line-join': 'round',
    },
  });
}
