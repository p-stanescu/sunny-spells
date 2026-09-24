import type {
  GeoLocationPoint,
  NationalPark,
} from './types/geoLocationDataTypes.ts';

export function extractGeoLocationPoints(
  geoLocationData: Readonly<{
    nationalParks: Record<string, NationalPark>;
  }>,
): GeoLocationPoint[] {
  const geoLocationPoints = Object.values(
    geoLocationData.nationalParks,
  ).flatMap((nationalPark) => nationalPark.points);

  return geoLocationPoints;
}
