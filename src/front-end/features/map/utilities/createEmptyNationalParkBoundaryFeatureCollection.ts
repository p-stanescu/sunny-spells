import type { NationalParkBoundaryFeatureCollection } from './createNationalParkBoundaryFeatureCollection.ts';

export function createEmptyNationalParkBoundaryFeatureCollection(): NationalParkBoundaryFeatureCollection {
  return {
    type: 'FeatureCollection',
    features: [],
  };
}
