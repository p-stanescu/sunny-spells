import type { NationalParkKey } from '../../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';
import type {
  WeatherDataNationalParks,
  WeatherDataPoint,
} from '../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';

export type ExtractedParkPoint = {
  parkKey: NationalParkKey;
  weatherDataPoint: WeatherDataPoint;
};

/**
 * Extracts weather points with the key of their national park.
 *
 * @param nationalParks - The parks from the weather data cache.
 * @returns The weather points paired with their national park keys.
 */
export function extractParkPoints(
  nationalParks: Readonly<WeatherDataNationalParks>,
): ExtractedParkPoint[] {
  const extractedParkPoints: ExtractedParkPoint[] = [];

  const weatherDataNationalParkEntries = Object.entries(nationalParks);

  for (const [key, nationalPark] of weatherDataNationalParkEntries) {
    const nationalParkKey = key as NationalParkKey;

    const nationalParkWeatherDataPointEntries = nationalPark.points.map(
      (weatherDataPoint) => ({
        parkKey: nationalParkKey,
        weatherDataPoint,
      }),
    );

    extractedParkPoints.push(...nationalParkWeatherDataPointEntries);
  }

  return extractedParkPoints;
}
