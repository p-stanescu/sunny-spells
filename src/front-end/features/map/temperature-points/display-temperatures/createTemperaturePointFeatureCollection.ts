import { formatTemperatureCelsius } from '../../../../utilities/formatTemperatureCelsius.ts';
import { createGeoJsonFeature } from '../../geo-json/createGeoJsonFeature.ts';
import { createGeoJsonFeatureCollection } from '../../geo-json/createGeoJsonFeatureCollection.ts';
import type {
  TemperatureData,
  TemperatureDataNationalPark,
  TemperatureDataPoint,
  TemperaturePointFeature,
  TemperaturePointFeatureCollection,
} from './types/temperatureTypes.ts';

/** Converts a reading into a point with its park name and Celsius label. */
export function createTemperaturePointFeature(
  parkName: TemperatureDataNationalPark['name'],
  temperatureDataPoint: TemperatureDataPoint,
): TemperaturePointFeature {
  const { coordinate, id, name, populationRank, weather } =
    temperatureDataPoint;

  const measuredTemperature = weather.temperature.value;

  const roundedTemperature = Math.round(measuredTemperature);

  const temperatureLabel = formatTemperatureCelsius(measuredTemperature);

  const coordinates: [number, number] = [coordinate.lon, coordinate.lat];

  const properties: TemperaturePointFeature['properties'] = {
    id,
    name,
    parkName,
    populationRank,
    temperature: roundedTemperature,
    temperatureLabel,
  };

  const geometry: TemperaturePointFeature['geometry'] = {
    type: 'Point',
    coordinates,
  };

  const temperaturePointFeature = createGeoJsonFeature(geometry, properties);

  return temperaturePointFeature;
}

/** Collects every park's temperature points in one GeoJSON collection. */
export function createTemperaturePointFeatureCollection(
  temperatureData: TemperatureData,
): TemperaturePointFeatureCollection {
  const temperaturePointFeatures: TemperaturePointFeature[] = [];

  for (const nationalPark of Object.values(temperatureData.nationalParks)) {
    for (const temperatureDataPoint of nationalPark.points) {
      const temperaturePointFeature = createTemperaturePointFeature(
        nationalPark.name,
        temperatureDataPoint,
      );

      temperaturePointFeatures.push(temperaturePointFeature);
    }
  }

  const featureCollection: TemperaturePointFeatureCollection =
    createGeoJsonFeatureCollection(temperaturePointFeatures);

  return featureCollection;
}
