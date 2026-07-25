import type { NationalParkBoundaryFeatureCollection } from '../types/mapGeoJsonTypes.ts';

export function createEmptyNationalParkBoundaryFeatureCollection(): NationalParkBoundaryFeatureCollection {
  return {
    type: 'FeatureCollection',
    features: [],
  };
}
