import type { GeographicCoordinate } from '../../../application/geo-location-data/types/geoLocationDataTypes.ts';

export function formatCoordinatesForQueryParameters(
  coordinates: ReadonlyArray<GeographicCoordinate>,
): { latitude: string; longitude: string } {
  const latitudes = coordinates.map(({ lat }) => lat);

  const longitudes = coordinates.map(({ lon }) => lon);

  return {
    latitude: latitudes.join(','),
    longitude: longitudes.join(','),
  };
}
