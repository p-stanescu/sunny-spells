import { calculateHaversineDistanceMiles } from './calculateHaversineDistanceMiles.ts';
import { extractParkPoints } from './extractParkPoints.ts';
import type {
  FindNearestParkPointsArgs,
  NearestParkPoint,
} from './types/findNearestParkPointsTypes.ts';

/**
 * Finds up to three nearest weather locations in national parks.
 *
 * @param args - The user coordinate and weather data.
 * @returns The nearest points with their parks and distances.
 */
export function findNearestParkPoints({
  userCoordinate,
  weatherData,
}: FindNearestParkPointsArgs): NearestParkPoint[] {
  const extractedParkPoints = extractParkPoints(weatherData.nationalParks);

  const nationalParkPointsWithDistances: NearestParkPoint[] = [];

  for (const { park, point } of extractedParkPoints) {
    const distanceMiles = calculateHaversineDistanceMiles(
      userCoordinate,
      point.coordinate,
    );

    nationalParkPointsWithDistances.push({
      park,
      point,
      distanceMiles,
    });
  }

  nationalParkPointsWithDistances.sort(
    (pointA, pointB) => pointA.distanceMiles - pointB.distanceMiles,
  );

  const nearestNationalParkPoints = nationalParkPointsWithDistances.slice(0, 3);

  return nearestNationalParkPoints;
}
