import type {
  GeoLocationData,
  GeoLocationPoint,
  NationalParkKey,
} from '../geo-location-data/types/geoLocationDataTypes.ts';

export function extractGeoLocationPointsFromGeoLocationData(
  geoLocationData: GeoLocationData,
): GeoLocationPoint[] {
  const geoLocationPoints: GeoLocationPoint[] = [];

  const { nationalParks } = geoLocationData;

  for (const nationalParkKey in nationalParks) {
    const nationalPark = nationalParks[nationalParkKey as NationalParkKey];

    const { points } = nationalPark;

    geoLocationPoints.push(...points);
  }

  return geoLocationPoints;
}
