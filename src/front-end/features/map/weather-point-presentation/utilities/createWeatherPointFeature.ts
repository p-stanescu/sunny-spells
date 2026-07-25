import type { WeatherDataPoint } from '../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import type { WeatherPointFeature } from '../types/weatherPointGeoJsonTypes.ts';

export function createWeatherPointFeature(
  parkName: string,
  point: WeatherDataPoint,
): WeatherPointFeature {
  const { coordinate, id, name, populationRank, weather } = point;

  const measuredTemperature = weather.temperature.value;

  const roundedTemperature = Math.round(measuredTemperature);

  const temperatureLabel = `${roundedTemperature}°C`;

  const coordinates: [number, number] = [coordinate.lon, coordinate.lat];

  const weatherPointFeature: WeatherPointFeature = {
    type: 'Feature',
    properties: {
      id,
      name,
      parkName,
      populationRank,
      temperature: roundedTemperature,
      temperatureLabel,
    },
    geometry: {
      type: 'Point',
      coordinates,
    },
  };

  return weatherPointFeature;
}
