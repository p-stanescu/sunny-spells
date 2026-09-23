import type {
  GeographicCoordinate,
  NationalPark,
} from '../geo-location-data/types/geoLocationDataTypes.ts';

export function extractCoordinates(
  geoLocationData: Readonly<{
    nationalParks: Record<string, NationalPark>;
  }>,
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
