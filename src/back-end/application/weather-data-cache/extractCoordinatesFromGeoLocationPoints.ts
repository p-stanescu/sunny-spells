import type {
  GeoLocationPoint,
  GeographicCoordinate,
} from '../geo-location-data/types/geoLocationDataTypes.ts';

export function extractCoordinatesFromGeoLocationPoints(
  geoLocationPoints: readonly GeoLocationPoint[],
): GeographicCoordinate[] {
  const coordinates: GeographicCoordinate[] = [];

  for (const geoLocationPoint of geoLocationPoints) {
    const { coordinate } = geoLocationPoint;

    coordinates.push(coordinate);
  }

  return coordinates;
}
