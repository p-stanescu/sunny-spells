import type {
  GeoLocationData,
  GeoLocationPoint,
} from './types/geoLocationDataTypes.ts';

export function extractGeoLocationPoints(
  geoLocationData: GeoLocationData,
): GeoLocationPoint[] {
  const geoLocationPoints = Object.values(
    geoLocationData.nationalParks,
  ).flatMap((nationalPark) => nationalPark.points);

  return geoLocationPoints;
}
