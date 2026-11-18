import type { NationalParkKey } from '../../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';
import {
  nationalParkBoundariesConfiguration,
  nationalParkBoundaryPropertiesConfiguration,
} from './nationalParkBoundariesConfiguration.ts';
import type {
  NationalParkBoundaryConfiguration,
  NationalParkBoundaryFeature,
  NationalParkBoundaryFeatureCollection,
} from './types/nationalParkTypes.ts';

/**
 * Converts every available national-park boundary into one GeoJSON collection.
 *
 * Configuration entries without boundary geometry are omitted because there
 * is nothing for the map to display.
 *
 * @param nationalParkBoundaries - Boundary data; defaults to the bundled national-park boundaries.
 * @returns GeoJSON containing every available national-park boundary.
 */
export function createNationalParkBoundaryFeatureCollection(
  nationalParkBoundaries: NationalParkBoundaryConfiguration = nationalParkBoundariesConfiguration,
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

    boundaryFeatures.push({
      type: 'Feature',
      geometry: boundary,
      properties: nationalParkBoundaryPropertiesConfiguration[nationalParkKey],
    });
  }

  return { type: 'FeatureCollection', features: boundaryFeatures };
}
