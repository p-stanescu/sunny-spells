import type { GeoLocationWeatherData } from '../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';

export type Coordinate = {
  lat: number;
  lon: number;
};

type NationalParks = GeoLocationWeatherData['nationalParks'];

type WeatherDataSubset = Readonly<{
  nationalParks: Partial<NationalParks>;
}>;

type NationalParkWeatherData = NationalParks[keyof NationalParks];

type WeatherPoint = NationalParkWeatherData['points'][number];

export type NearestParkPoint = {
  park: NationalParkWeatherData;
  point: WeatherPoint;
  distanceMiles: number;
};

type FindNearestParkPointsOptions = {
  userCoordinate: Coordinate;
  weatherData: WeatherDataSubset;
  limit?: number;
};

const EARTH_RADIUS_MILES = 3958.7613;

/**
 * Converts an angle from degrees to radians.
 *
 * @param degrees - The angle measured in degrees.
 * @returns The same angle measured in radians.
 */
function degreesToRadians(degrees: number): number {
  return degrees * (Math.PI / 180);
}

/**
 * Calculates the distance over the earth's surface between two coordinates.
 *
 * @param origin - The starting coordinate.
 * @param destination - The destination coordinate.
 * @returns The distance between the coordinates in miles.
 */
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

/**
 * Associates a park location with its park and its distance from the user.
 *
 * @param park - The national park containing the location.
 * @param point - A weather location belonging to the national park.
 * @param userCoordinate - The user's current coordinate.
 * @returns A candidate national park location with its distance in miles.
 */
function createNearestParkPoint(
  park: NationalParkWeatherData,
  point: WeatherPoint,
  userCoordinate: Coordinate,
): NearestParkPoint {
  const distanceMiles = calculateHaversineDistanceMiles(
    userCoordinate,
    point.coordinate,
  );

  return {
    park,
    point,
    distanceMiles,
  };
}

/**
 * Selects the single closest weather location belonging to one national park.
 *
 * @param park - The national park whose locations will be compared.
 * @param userCoordinate - The user's current coordinate.
 * @returns The park's closest location, or `undefined` when it has no locations.
 */
function findNearestPointForPark(
  park: NationalParkWeatherData,
  userCoordinate: Coordinate,
): NearestParkPoint | undefined {
  const nearestPoint = park.points.reduce<NearestParkPoint | undefined>(
    (currentNearestPoint, point) => {
      const candidate = createNearestParkPoint(park, point, userCoordinate);

      if (currentNearestPoint === undefined) {
        return candidate;
      }

      if (candidate.distanceMiles < currentNearestPoint.distanceMiles) {
        return candidate;
      }

      return currentNearestPoint;
    },
    undefined,
  );

  return nearestPoint;
}

/**
 * Identifies results that contain a national park location.
 *
 * @param nearestPoint - A possible nearest-location result.
 * @returns Whether the result contains a national park location.
 */
function isNearestParkPoint(
  nearestPoint: NearestParkPoint | undefined,
): nearestPoint is NearestParkPoint {
  return nearestPoint !== undefined;
}

/**
 * Finds the nearest national parks and represents each park by its closest
 * weather location.
 *
 * @param options - The user coordinate, weather data, and maximum park count.
 * @returns The closest location from each of the nearest distinct parks.
 */
export function findNearestParkPoints({
  userCoordinate,
  weatherData,
  limit = 3,
}: FindNearestParkPointsOptions): NearestParkPoint[] {
  if (limit <= 0) {
    return [];
  }

  const nationalParks = Object.values(weatherData.nationalParks);

  const possibleNearestPoints = nationalParks.map((park) => {
    const nearestPoint = findNearestPointForPark(park, userCoordinate);

    return nearestPoint;
  });

  const nearestPointForEachPark =
    possibleNearestPoints.filter(isNearestParkPoint);

  const nearestParkPoints = nearestPointForEachPark
    .sort((firstResult, secondResult) => {
      const distanceDifference =
        firstResult.distanceMiles - secondResult.distanceMiles;

      return distanceDifference;
    })
    .slice(0, limit);

  return nearestParkPoints;
}
