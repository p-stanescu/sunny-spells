import type { GeographicCoordinate } from '../../../application/geo-location-data/types/geoLocationDataTypes.ts';

export function formatCoordinatesForQueryParameters(
  coordinates: ReadonlyArray<GeographicCoordinate>,
): { latitude: string; longitude: string } {
  const latitudes: number[] = [];

  const longitudes: number[] = [];

  for (const { lat, lon } of coordinates) {
    latitudes.push(lat);
    longitudes.push(lon);
  }

  const latitudeQueryParameter = latitudes.join(',');

  const longitudeQueryParameter = longitudes.join(',');

  return {
    latitude: latitudeQueryParameter,
    longitude: longitudeQueryParameter,
  };
}
