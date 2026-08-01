import type {
  NationalParkBoundaries,
  NationalParkBoundaryFeature,
  NationalParkBoundaryFeatureCollection,
} from './nationalParkBoundaryTypes.ts';

/**
 * Converts national-park boundaries into the GeoJSON consumed by the map.
 *
 * @param nationalParkBoundaries - Every park identity and polygon geometry.
 * @returns A feature collection containing one feature for each park.
 */
export function createNationalParkBoundaryFeatureCollection(
  nationalParkBoundaries: NationalParkBoundaries,
): NationalParkBoundaryFeatureCollection {
  const boundaryFeatures: NationalParkBoundaryFeature[] = [];

  for (const nationalParkBoundary of nationalParkBoundaries) {
    const { boundary, id, name } = nationalParkBoundary;

    const boundaryFeature: NationalParkBoundaryFeature = {
      type: 'Feature',
      properties: {
        id,
        name,
      },
      geometry: boundary,
    };

    boundaryFeatures.push(boundaryFeature);
  }

  const boundaryFeatureCollection: NationalParkBoundaryFeatureCollection = {
    type: 'FeatureCollection',
    features: boundaryFeatures,
  };

  return boundaryFeatureCollection;
}
