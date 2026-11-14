import type { Feature, FeatureCollection, Point } from 'geojson';
import type { WeatherDataPoint } from '../../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';

type TemperaturePointProperties = Pick<WeatherDataPoint, 'populationRank'> & {
  temperatureLabel: string;
};

type TemperaturePointGeometry = Point & {
  coordinates: [longitude: number, latitude: number];
};

export type TemperaturePointFeature = Feature<
  TemperaturePointGeometry,
  TemperaturePointProperties
>;

export type TemperaturePointFeatureCollection = FeatureCollection<
  TemperaturePointGeometry,
  TemperaturePointProperties
>;
