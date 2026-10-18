import type {
  NationalParkBoundaryFillLayer,
  NationalParkBoundaryLabelLayer,
  NationalParkBoundaryOutlineLayer,
} from './types/nationalParkRenderingTypes.ts';

/**
 Stable source identifier shared by boundary creation and later source
 updates.
 */
export const NATIONAL_PARK_BOUNDARY_SOURCE_ID = 'national-park-boundaries';

/** Blue park names appear progressively, with thresholds based on park size. */
export const NATIONAL_PARK_BOUNDARY_LABEL_LAYER: NationalParkBoundaryLabelLayer =
  {
    id: 'national-park-boundaries-label',
    type: 'symbol',
    source: 'national-park-labels',
    minzoom: 5,
    filter: ['>=', ['zoom'], ['get', 'minZoom']],
    layout: {
      'text-field': ['get', 'label'],
      'text-font': ['Noto Sans Bold'],
      'text-size': 16,
      'text-max-width': 100,
      'text-padding': 6,
      'text-variable-anchor': ['center', 'top', 'bottom', 'left', 'right'],
      'text-allow-overlap': false,
      'text-ignore-placement': false,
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
export const NATIONAL_PARK_BOUNDARY_FILL_LAYER: NationalParkBoundaryFillLayer =
  {
    id: 'national-park-boundaries-fill',
    type: 'fill',
    source: NATIONAL_PARK_BOUNDARY_SOURCE_ID,
    paint: {
      'fill-color': '#6F8F63',
      'fill-opacity': 0.18,
    },
  };

/**
 * A solid green outline grows from three pixels at zoom five to five pixels at
 * zoom ten so that the park remains legible across map scales.
 */
export const NATIONAL_PARK_BOUNDARY_OUTLINE_LAYER: NationalParkBoundaryOutlineLayer =
  {
    id: 'national-park-boundaries-outline',
    type: 'line',
    source: NATIONAL_PARK_BOUNDARY_SOURCE_ID,
    paint: {
      'line-color': '#1F5F2A',
      'line-opacity': 1,
      'line-width': ['interpolate', ['linear'], ['zoom'], 5, 3, 10, 5],
    },
    layout: {
      'line-cap': 'round',
      'line-join': 'round',
    },
  };
