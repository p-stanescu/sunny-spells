import type {
  GeoLocationData,
  GeoLocationPoint,
  GeographicCoordinate,
  NationalParkKey,
} from '../geo-location-data/types/geoLocationDataTypes.ts';

export function extractCoordinates(
  geoLocationData: GeoLocationData,
): GeographicCoordinate[] {
  const geoLocationPoints: GeoLocationPoint[] = [];

  const { nationalParks } = geoLocationData;

  for (const nationalParkKey in nationalParks) {
    const nationalPark = nationalParks[nationalParkKey as NationalParkKey];

    geoLocationPoints.push(...nationalPark.points);
  }

  const coordinates: GeographicCoordinate[] = [];

  for (const geoLocationPoint of geoLocationPoints) {
    coordinates.push(geoLocationPoint.coordinate);
  }

  return coordinates;
}
