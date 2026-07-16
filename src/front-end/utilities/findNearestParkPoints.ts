import type { GeoLocationWeatherData } from '../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';

export type Coordinate = {
  lat: number;
  lon: number;
};

type NationalParks = GeoLocationWeatherData['nationalParks'];

type NationalParkWeatherData = NationalParks[keyof NationalParks];

type WeatherPoint = NationalParkWeatherData['points'][number];

export type NearestParkPoint = {
  park: NationalParkWeatherData;
  point: WeatherPoint;
  distanceMiles: number;
};

type FindNearestParkPointsOptions = {
  userCoordinate: Coordinate;
  weatherData: GeoLocationWeatherData;
  limit?: number;
};

const EARTH_RADIUS_MILES = 3958.7613;

function degreesToRadians(degrees: number): number {
  return degrees * (Math.PI / 180);
}

export function calculateHaversineDistanceMiles(
  origin: Coordinate,
  destination: Coordinate,
): number {
  const latitudeDifference = degreesToRadians(destination.lat - origin.lat);

  const longitudeDifference = degreesToRadians(destination.lon - origin.lon);

  const originLatitude = degreesToRadians(origin.lat);

  const destinationLatitude = degreesToRadians(destination.lat);

  const haversine =
    Math.sin(latitudeDifference / 2) ** 2 +
    Math.cos(originLatitude) *
      Math.cos(destinationLatitude) *
      Math.sin(longitudeDifference / 2) ** 2;

  const angularDistance =
    2 * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine));

  return EARTH_RADIUS_MILES * angularDistance;
}

export function findNearestParkPoints({
  userCoordinate,
  weatherData,
  limit = 3,
}: FindNearestParkPointsOptions): NearestParkPoint[] {
  if (limit <= 0) {
    return [];
  }

  return Object.values(weatherData.nationalParks)
    .flatMap((park) =>
      park.points.map((point) => ({
        park,
        point,
        distanceMiles: calculateHaversineDistanceMiles(
          userCoordinate,
          point.coordinate,
        ),
      })),
    )
    .sort(
      (firstResult, secondResult) =>
        firstResult.distanceMiles - secondResult.distanceMiles,
    )
    .slice(0, limit);
}
