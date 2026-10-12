import { calculateHaversineDistanceMiles } from '../../../../utilities/calculateHaversineDistanceMiles.ts';
import { extractParkPoints } from '../../../../utilities/extractParkPoints.ts';
import type {
  FindNearestParkPointsOptions,
  NearestParkPoint,
} from './types/findNearestParkPointsTypes.ts';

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
