import type {
  GeographicCoordinate,
  GeoLocationPoint,
} from '../geo-location-data/types/geoLocationDataTypes.ts';

type GeoLocationDataWithPoints = {
  readonly nationalParks: Readonly<
    Record<
      string,
      {
        readonly points: readonly GeoLocationPoint[];
      }
    >
  >;
};

export function getCoordinatesFromGeoLocationData(
  geoLocationData: GeoLocationDataWithPoints,
): GeographicCoordinate[] {
  const nationalParks = Object.values(geoLocationData.nationalParks);

  const geoLocationPoints = nationalParks.flatMap((nationalPark) => {
    const points = nationalPark.points;

    return points;
  });

  const coordinates: GeographicCoordinate[] = [];

  for (const geoLocationPoint of geoLocationPoints) {
    const coordinate = geoLocationPoint.coordinate;

    coordinates.push(coordinate);
  }

  return coordinates;
}
