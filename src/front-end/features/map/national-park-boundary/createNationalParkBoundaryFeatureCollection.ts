import { createGeoJsonFeature } from '../geo-json/createGeoJsonFeature.ts';
import { createGeoJsonFeatureCollection } from '../geo-json/createGeoJsonFeatureCollection.ts';
import type {
  NationalParkBoundaryFeature,
  NationalParkBoundaryFeatureCollection,
  NationalParks,
} from './nationalParkBoundaryTypes.ts';

/**
 * Converts every available national-park boundary into one GeoJSON collection.
 *
 * Parks without boundary geometry are omitted because there is nothing for the
 * map to display.
 *
 * @param nationalParks - The validated national parks returned by the backend.
 * @returns GeoJSON containing every available national-park boundary.
 */
export function createNationalParkBoundaryFeatureCollection(
  nationalParks: NationalParks,
): NationalParkBoundaryFeatureCollection {
  const nationalParkList = Object.values(nationalParks);

  const boundaryFeatures: NationalParkBoundaryFeature[] = [];

  for (const nationalPark of nationalParkList) {
    const { boundary, id, name } = nationalPark;

    if (boundary === undefined) {
      continue;
    }

    const properties: NationalParkBoundaryFeature['properties'] = {
      id,
      name,
    };

    const boundaryFeature = createGeoJsonFeature(boundary, properties);

    boundaryFeatures.push(boundaryFeature);
  }

  const featureCollection = createGeoJsonFeatureCollection(boundaryFeatures);

  return featureCollection;
}
