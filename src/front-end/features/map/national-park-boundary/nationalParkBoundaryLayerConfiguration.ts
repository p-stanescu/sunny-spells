import type {
  FillLayerSpecification,
  SymbolLayerSpecification,
  LineLayerSpecification,
} from 'maplibre-gl';

/**
 * Stable source identifier shared by the park boundary layers.
 */
export const NATIONAL_PARK_BOUNDARY_SOURCE_ID = 'national-park-boundaries';

/** Blue park names appear progressively, with thresholds based on park size. */
export const NATIONAL_PARK_BOUNDARY_LABEL_LAYER: SymbolLayerSpecification = {
  id: 'national-park-boundaries-label',
  type: 'symbol',
  source: 'national-park-labels',
  minzoom: 5,
  filter: ['>=', ['zoom'], ['get', 'minZoom']],
  layout: {
    'text-field': ['get', 'label'],
    'text-font': ['Noto Sans Bold'],
    'text-max-width': 100,
    'text-padding': 6,
    'text-variable-anchor': ['center', 'top', 'bottom', 'left', 'right'],
  },
  paint: {
    'text-color': '#245A9C',
    'text-halo-color': '#F6F8EF',
    'text-halo-width': 1.5,
  },
};

/**
 * A translucent green fill keeps the underlying map details visible through
 * the national-park polygons.
 */
export const NATIONAL_PARK_BOUNDARY_FILL_LAYER: FillLayerSpecification = {
  id: 'national-park-boundaries-fill',
  type: 'fill',
  source: NATIONAL_PARK_BOUNDARY_SOURCE_ID,
  paint: {
    'fill-color': '#6F8F63',
    'fill-opacity': 0.18,
  },
};

/**
 * A thin green outline grows from one pixel at zoom five to two at zoom ten,
 * keeping narrow park areas legible without obscuring the underlying map.
 */
export const NATIONAL_PARK_BOUNDARY_OUTLINE_LAYER: LineLayerSpecification = {
  id: 'national-park-boundaries-outline',
  type: 'line',
  source: NATIONAL_PARK_BOUNDARY_SOURCE_ID,
  paint: {
    'line-color': '#1F5F2A',
    'line-width': ['interpolate', ['linear'], ['zoom'], 5, 1, 10, 2],
  },
  layout: {
    'line-cap': 'round',
    'line-join': 'round',
  },
};
