import type { NationalParkKey } from '../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';
import { createGeoJsonFeature } from '../geo-json/createGeoJsonFeature.ts';
import { createGeoJsonFeatureCollection } from '../geo-json/createGeoJsonFeatureCollection.ts';
import { nationalParkBoundaryPropertiesConfiguration } from './nationalParkBoundariesConfiguration.ts';
import type {
  NationalParkBoundaryConfiguration,
  NationalParkBoundaryFeature,
  NationalParkBoundaryFeatureCollection,
} from './nationalParkBoundaryTypes.ts';

/**
 * Converts every available national-park boundary into one GeoJSON collection.
 *
 * Configuration entries without boundary geometry are omitted because there
 * is nothing for the map to display.
 *
 * @param nationalParkBoundaries - The build-time national-park boundaries.
 * @returns GeoJSON containing every available national-park boundary.
 */
export function createNationalParkBoundaryFeatureCollection(
  nationalParkBoundaries: NationalParkBoundaryConfiguration,
): NationalParkBoundaryFeatureCollection {
  const nationalParkKeys = Object.keys(
    nationalParkBoundaries,
  ) as NationalParkKey[];

  const boundaryFeatures: NationalParkBoundaryFeature[] = [];

  for (const nationalParkKey of nationalParkKeys) {
    const boundary = nationalParkBoundaries[nationalParkKey];

    if (boundary === undefined) {
      continue;
    }

    const properties = nationalParkBoundaryPropertiesConfiguration[
      nationalParkKey
    ] satisfies NationalParkBoundaryFeature['properties'];

    const boundaryFeature = createGeoJsonFeature(boundary, properties);

    boundaryFeatures.push(boundaryFeature);
  }

  const featureCollection = createGeoJsonFeatureCollection(boundaryFeatures);

  return featureCollection;
}
