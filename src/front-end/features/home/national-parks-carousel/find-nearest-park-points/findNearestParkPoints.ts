import type { GeographicCoordinate } from '../../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';
import { extractParkPoints } from '../../../../utilities/extractParkPoints.ts';
import type {
  FindNearestParkPointsOptions,
  NearestParkPoint,
} from './types/findNearestParkPointsTypes.ts';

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
  origin: GeographicCoordinate,
  destination: GeographicCoordinate,
): number {
  const earthRadiusMiles = 3958.7613;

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

  return earthRadiusMiles * angularDistance;
}

/**
 * Finds the nearest weather locations in national parks.
 *
 * @param options - The user coordinate, weather data, and maximum point count.
 * @returns The nearest points with their parks and distances.
 */
export function findNearestParkPoints({
  userCoordinate,
  weatherData,
  limit,
}: FindNearestParkPointsOptions): NearestParkPoint[] {
  const extractedParkPoints = extractParkPoints(weatherData.nationalParks);

  const nationalParkPointsWithDistances: NearestParkPoint[] = [];

  for (const { parkKey, weatherDataPoint } of extractedParkPoints) {
    const nationalPark = weatherData.nationalParks[parkKey];

    const distanceMiles = calculateHaversineDistanceMiles(
      userCoordinate,
      weatherDataPoint.coordinate,
    );

    nationalParkPointsWithDistances.push({
      park: nationalPark,
      point: weatherDataPoint,
      distanceMiles,
    });
  }

  nationalParkPointsWithDistances.sort(
    (pointA, pointB) => pointA.distanceMiles - pointB.distanceMiles,
  );

  const nearestNationalParkPoints = nationalParkPointsWithDistances.slice(
    0,
    limit,
  );

  return nearestNationalParkPoints;
}
