import type {
  NationalParkBoundaryFillLayer,
  NationalParkBoundaryOutlineLayer,
} from './nationalParkBoundaryTypes.ts';

/**
 * Stable source identifier shared by boundary creation and later source
 * updates.
 */
export const NATIONAL_PARK_BOUNDARY_SOURCE_ID = 'national-park-boundaries';

/**
 * A translucent green fill keeps the underlying map details visible through
 * the North York Moors polygon.
 */
export const NATIONAL_PARK_BOUNDARY_FILL_LAYER: NationalParkBoundaryFillLayer =
  {
    id: 'national-park-boundaries-fill',
    type: 'fill',
    source: NATIONAL_PARK_BOUNDARY_SOURCE_ID,
    paint: {
      'fill-color': '#6f8f63',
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
      'line-color': '#1f5f2a',
      'line-opacity': 1,
      'line-width': ['interpolate', ['linear'], ['zoom'], 5, 3, 10, 5],
    },
    layout: {
      'line-cap': 'round',
      'line-join': 'round',
    },
  };
