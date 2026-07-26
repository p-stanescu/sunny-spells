import type { NationalParkBoundaryFeatureCollection } from '../types/mapGeoJsonTypes.ts';

/**
 * Creates the empty GeoJSON value used before national-park boundary data is
 * available.
 *
 * @returns A `NationalParkBoundaryFeatureCollection` with no features.
 */
export function createEmptyNationalParkBoundaryFeatureCollection(): NationalParkBoundaryFeatureCollection {
  const emptyBoundaryFeatureCollection: NationalParkBoundaryFeatureCollection =
    {
      type: 'FeatureCollection',
      features: [],
    };

  return emptyBoundaryFeatureCollection;
}
