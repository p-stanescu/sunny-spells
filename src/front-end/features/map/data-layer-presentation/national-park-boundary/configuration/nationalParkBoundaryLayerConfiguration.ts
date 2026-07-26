import type {
  NationalParkBoundaryFillLayerSpecification,
  NationalParkBoundaryOutlineLayerSpecification,
} from '../types/nationalParkBoundaryPresentationTypes.ts';

/**
 * Stable source identifier shared by boundary layer creation and source
 * synchronization.
 */
export const NATIONAL_PARK_BOUNDARY_SOURCE_ID = 'national-park-boundaries';

/**
 * A translucent green fill keeps map labels and geographic details visible
 * through the displayed national-park polygon.
 */
export const NATIONAL_PARK_BOUNDARY_FILL_LAYER: NationalParkBoundaryFillLayerSpecification =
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
 * The solid green outline grows from three pixels at zoom level five to five
 * pixels at zoom level ten, keeping the polygon legible across map scales.
 */
export const NATIONAL_PARK_BOUNDARY_OUTLINE_LAYER: NationalParkBoundaryOutlineLayerSpecification =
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
