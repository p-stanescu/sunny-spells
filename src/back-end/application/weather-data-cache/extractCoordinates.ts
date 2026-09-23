import type {
  GeoLocationData,
  GeographicCoordinate,
} from '../geo-location-data/types/geoLocationDataTypes.ts';

export function extractCoordinates(
  geoLocationData: GeoLocationData,
): GeographicCoordinate[] {
  const nationalParks = Object.values(geoLocationData.nationalParks);

  const geoLocationPoints = nationalParks.flatMap(
    (nationalPark) => nationalPark.points,
  );

  const coordinates = geoLocationPoints.map(
    (geoLocationPoint) => geoLocationPoint.coordinate,
  );

  return coordinates;
}
