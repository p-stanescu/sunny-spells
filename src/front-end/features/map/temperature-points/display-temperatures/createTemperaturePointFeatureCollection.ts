import type {
  WeatherDataNationalParks,
  WeatherDataPoint,
} from '../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { formatTemperatureCelsius } from '../../../../utilities/formatTemperatureCelsius.ts';
import { createGeoJsonFeature } from '../../geo-json/createGeoJsonFeature.ts';
import { createGeoJsonFeatureCollection } from '../../geo-json/createGeoJsonFeatureCollection.ts';
import type {
  TemperaturePointFeature,
  TemperaturePointFeatureCollection,
} from './types/temperatureTypes.ts';

/** Converts a reading into a map point with its population rank and Celsius label. */
export function createTemperaturePointFeature(
  weatherDataPoint: WeatherDataPoint,
): TemperaturePointFeature {
  const { coordinate, populationRank, weather } = weatherDataPoint;

  const temperatureLabel = formatTemperatureCelsius(weather.temperature.value);

  const properties: TemperaturePointFeature['properties'] = {
    populationRank,
    temperatureLabel,
  };

  const geometry: TemperaturePointFeature['geometry'] = {
    type: 'Point',
    coordinates: [coordinate.lon, coordinate.lat],
  };

  const temperaturePointFeature = createGeoJsonFeature(geometry, properties);

  return temperaturePointFeature;
}

/** Collects every park's temperature points in one GeoJSON collection. */
export function createTemperaturePointFeatureCollection(
  nationalParks: Readonly<Partial<WeatherDataNationalParks>>,
): TemperaturePointFeatureCollection {
  const weatherDataPoints = Object.values(nationalParks).flatMap(
    ({ points }) => points,
  );

  const temperaturePointFeatures = weatherDataPoints.map(
    createTemperaturePointFeature,
  );

  const featureCollection: TemperaturePointFeatureCollection =
    createGeoJsonFeatureCollection(temperaturePointFeatures);

  return featureCollection;
}
