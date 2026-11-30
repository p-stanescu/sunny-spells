import { calculateHaversineDistanceMiles } from './calculateHaversineDistanceMiles.ts';
import { extractParkPoints } from './extractParkPoints.ts';
import type {
  FindNearbyNationalParkPointsArgs,
  NearbyNationalParkPoint,
} from './types/findNearbyNationalParkPointsTypes.ts';

/**
 * Finds up to three nearest weather locations in national parks.
 *
 * @param args - The user coordinate and weather data.
 * @returns The nearest points with their parks and distances.
 */
export function findNearbyNationalParkPoints({
  userCoordinate,
  weatherData,
}: FindNearbyNationalParkPointsArgs): NearbyNationalParkPoint[] {
  const extractedParkPoints = extractParkPoints(weatherData.nationalParks);

  const nationalParkPointsWithDistances: NearbyNationalParkPoint[] = [];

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

  const nearbyNationalParkPoints = nationalParkPointsWithDistances.slice(0, 3);

  return nearbyNationalParkPoints;
}
