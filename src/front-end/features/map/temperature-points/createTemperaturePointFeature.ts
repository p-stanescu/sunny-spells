import type {
  TemperatureDataPoint,
  TemperaturePointFeature,
} from './temperaturePointTypes.ts';

/**
 * Converts one weather reading into a display-ready temperature point.
 *
 * @param parkName - The name of the point's containing national park.
 * @param temperatureDataPoint - The identity, coordinate, rank, and reading.
 * @returns A GeoJSON point with a rounded, human-readable Celsius label.
 */
export function createTemperaturePointFeature(
  parkName: string,
  temperatureDataPoint: TemperatureDataPoint,
): TemperaturePointFeature {
  const { coordinate, id, name, populationRank, weather } =
    temperatureDataPoint;

  const measuredTemperature = weather.temperature.value;

  const roundedTemperature = Math.round(measuredTemperature);

  const temperatureLabel = `${roundedTemperature}°C`;

  const coordinates: [number, number] = [coordinate.lon, coordinate.lat];

  const temperaturePointFeature: TemperaturePointFeature = {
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

  return temperaturePointFeature;
}
