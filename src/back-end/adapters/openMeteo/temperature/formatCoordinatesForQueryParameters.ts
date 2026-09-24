import type { GeographicCoordinate } from '../../../application/geo-location-data/types/geoLocationDataTypes.ts';

export function formatCoordinatesForQueryParameters(
  coordinates: ReadonlyArray<GeographicCoordinate>,
): [latitudeQueryParameter: string, longitudeQueryParameter: string] {
  const latitudes: number[] = [];

  const longitudes: number[] = [];

  for (const { lat, lon } of coordinates) {
    latitudes.push(lat);
    longitudes.push(lon);
  }

  const latitudeQueryParameter = latitudes.join(',');

  const longitudeQueryParameter = longitudes.join(',');

  const formattedCoordinateQueryParameters: [string, string] = [
    latitudeQueryParameter,
    longitudeQueryParameter,
  ];

  return formattedCoordinateQueryParameters;
}
