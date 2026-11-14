import type {
  WeatherDataNationalParks,
  WeatherDataPoint,
} from '../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { formatTemperatureCelsius } from '../../../../utilities/formatTemperatureCelsius.ts';
import type {
  TemperaturePointFeature,
  TemperaturePointFeatureCollection,
} from './types/temperatureTypes.ts';

/** Converts a reading into a map point with its population rank and Celsius label. */
export function createTemperaturePointFeature(
  weatherDataPoint: WeatherDataPoint,
): TemperaturePointFeature {
  const { coordinate, populationRank, weather } = weatherDataPoint;

  return {
    type: 'Feature',
    geometry: {
      type: 'Point',
      coordinates: [coordinate.lon, coordinate.lat],
    },
    properties: {
      populationRank,
      temperatureLabel: formatTemperatureCelsius(weather.temperature.value),
    },
  };
}

/** Collects every park's temperature points in one GeoJSON collection. */
export function createTemperaturePointFeatureCollection(
  nationalParks: Readonly<Partial<WeatherDataNationalParks>>,
): TemperaturePointFeatureCollection {
  const weatherDataPoints = Object.values(nationalParks).flatMap(
    ({ points }) => points,
  );

  return {
    type: 'FeatureCollection',
    features: weatherDataPoints.map(createTemperaturePointFeature),
  };
}
