import type { NationalParkBoundaryFeatureCollection } from '../types/mapGeoJsonTypes.ts';

export function createEmptyNationalParkBoundaryFeatureCollection(): NationalParkBoundaryFeatureCollection {
  const emptyBoundaryFeatureCollection: NationalParkBoundaryFeatureCollection =
    {
      type: 'FeatureCollection',
      features: [],
    };

  return emptyBoundaryFeatureCollection;
}
