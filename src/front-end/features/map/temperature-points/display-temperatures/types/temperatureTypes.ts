import type { WeatherDataPoint } from '../../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import type {
  GeoJsonFeature,
  GeoJsonFeatureCollection,
} from '../../../geo-json/types/geoJsonTypes.ts';

type TemperaturePointProperties = Pick<WeatherDataPoint, 'populationRank'> & {
  temperatureLabel: string;
};

type TemperaturePointGeometry = {
  type: 'Point';
  coordinates: [longitude: number, latitude: number];
};

export type TemperaturePointFeature = GeoJsonFeature<
  TemperaturePointGeometry,
  TemperaturePointProperties
>;

export type TemperaturePointFeatureCollection =
  GeoJsonFeatureCollection<TemperaturePointFeature>;
