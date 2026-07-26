import type { WeatherDataPoint } from '../../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import type { WeatherPointFeature } from '../types/weatherPointGeoJsonTypes.ts';

/**
 * Projects one weather-data point into the GeoJSON representation displayed on
 * the map, including a rounded Celsius label.
 *
 * @param parkName - The display name of the point's containing national park.
 * @param point - The weather point containing identity, coordinates, and data.
 * @returns A `WeatherPointFeature` with longitude-first point geometry.
 */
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
