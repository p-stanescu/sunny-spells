import { calculateHaversineDistanceMiles } from '../../../../utilities/calculateHaversineDistanceMiles.ts';
import { extractParkPoints } from '../../../../utilities/extractParkPoints.ts';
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
    3,
  );

  return nearestNationalParkPoints;
}
