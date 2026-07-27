import type {
  NationalParkBoundary,
  NationalParkBoundaryFeature,
  NationalParkBoundaryFeatureCollection,
} from './nationalParkBoundaryTypes.ts';

/**
 * Converts one national-park boundary into the GeoJSON consumed by the map.
 *
 * @param nationalParkBoundary - The park identity and polygon geometry.
 * @returns A feature collection containing exactly one national-park feature.
 */
export function createNationalParkBoundaryFeatureCollection(
  nationalParkBoundary: NationalParkBoundary,
): NationalParkBoundaryFeatureCollection {
  const { boundary, id, name } = nationalParkBoundary;

  const boundaryFeature: NationalParkBoundaryFeature = {
    type: 'Feature',
    properties: {
      id,
      name,
    },
    geometry: boundary,
  };

  const boundaryFeatureCollection: NationalParkBoundaryFeatureCollection = {
    type: 'FeatureCollection',
    features: [boundaryFeature],
  };

  return boundaryFeatureCollection;
}
