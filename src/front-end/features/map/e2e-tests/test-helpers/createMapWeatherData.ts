import { createWeatherDataTestData } from '../../../../../back-end/application/weather-data-cache/tests/createWeatherDataTestData.ts';
import type {
  GeoLocationWeatherData,
  WeatherDataNationalPark,
} from '../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';

function assignParkTemperatures(
  park: WeatherDataNationalPark,
  parkIndex: number,
): void {
  park.points.forEach((point, pointIndex) => {
    const temperatureValue = 10 + parkIndex + pointIndex / 10;

    point.weather.temperature.value = temperatureValue;
  });
}

export function createMapWeatherData(): GeoLocationWeatherData {
  const weatherData = createWeatherDataTestData('2026-08-01T12:00:00.000Z');

  const nationalParks = Object.values(weatherData.nationalParks);

  nationalParks.forEach(assignParkTemperatures);

  return weatherData;
}
