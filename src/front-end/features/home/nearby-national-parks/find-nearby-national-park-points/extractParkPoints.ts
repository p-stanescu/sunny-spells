import type { WeatherDataNationalParks } from '../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import type { ExtractedParkPoint } from './types/findNearbyNationalParkPointsTypes.ts';

/**
 * Extracts weather points paired with their national park.
 *
 * @param nationalParks - The parks from the weather data cache.
 * @returns The weather points paired with their national parks.
 */
export function extractParkPoints(
  nationalParks: Readonly<WeatherDataNationalParks>,
): ExtractedParkPoint[] {
  const parks = Object.values(nationalParks);

  return parks.flatMap((park) => {
    const pointsWithPark = park.points.map((point) => ({ park, point }));

    return pointsWithPark;
  });
}
