import type {
  GeoLocationData,
  GeoLocationPoint,
} from '../geo-location-data/types/geoLocationDataTypes.ts';

export function extractGeoLocationPoints(
  geoLocationData: GeoLocationData,
): GeoLocationPoint[] {
  const geoLocationPoints = Object.values(
    geoLocationData.nationalParks,
  ).flatMap<GeoLocationPoint>((nationalPark) => nationalPark.points);

  return geoLocationPoints;
}
