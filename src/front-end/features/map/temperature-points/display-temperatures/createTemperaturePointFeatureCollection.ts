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

/**
 * Converts one weather reading into a display-ready temperature point.
 *
 * @param parkName - The name of the point's containing national park.
 * @param temperatureDataPoint - The identity, coordinate, rank, and reading.
 * @returns A GeoJSON point with a rounded, human-readable Celsius label.
 */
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

/**
 * Converts every reading in one park into temperature-point features.
 *
 * @param nationalPark - The park name and its temperature readings.
 * @returns The temperature features belonging to the supplied park.
 */
function createTemperaturePointFeaturesForPark(
  nationalPark: TemperatureDataNationalPark,
): TemperaturePointFeature[] {
  const { name: parkName, points } = nationalPark;

  const temperaturePointFeatures: TemperaturePointFeature[] = [];

  for (const temperatureDataPoint of points) {
    const temperaturePointFeature = createTemperaturePointFeature(
      parkName,
      temperatureDataPoint,
    );

    temperaturePointFeatures.push(temperaturePointFeature);
  }

  return temperaturePointFeatures;
}

/**
 * Flattens every park's temperature readings into one GeoJSON collection.
 *
 * @param temperatureData - Current temperature data grouped by national park.
 * @returns A feature collection containing every available temperature point.
 */
export function createTemperaturePointFeatureCollection(
  temperatureData: TemperatureData,
): TemperaturePointFeatureCollection {
  const { nationalParks } = temperatureData;

  const nationalParkList = Object.values(nationalParks);

  const temperaturePointFeatureGroups = nationalParkList.map(
    createTemperaturePointFeaturesForPark,
  );

  const temperaturePointFeatures = temperaturePointFeatureGroups.flat();

  const featureCollection: TemperaturePointFeatureCollection =
    createGeoJsonFeatureCollection(temperaturePointFeatures);

  return featureCollection;
}
