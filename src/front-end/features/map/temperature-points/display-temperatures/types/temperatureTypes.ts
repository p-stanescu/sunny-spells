import type {
  GeoLocationWeatherData,
  Temperature,
  WeatherDataNationalPark,
  WeatherDataPoint,
} from '../../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import type {
  GeoJsonFeature,
  GeoJsonFeatureCollection,
} from '../../../geo-json/types/geoJsonTypes.ts';

export type TemperatureDataPoint = Readonly<
  Pick<WeatherDataPoint, 'id' | 'name' | 'populationRank'> & {
    coordinate: Readonly<WeatherDataPoint['coordinate']>;
    weather: Readonly<{
      temperature: Readonly<Temperature>;
    }>;
  }
>;

export type TemperatureDataNationalPark = Readonly<{
  name: WeatherDataNationalPark['name'];
  points: ReadonlyArray<TemperatureDataPoint>;
}>;

export type TemperatureData = Readonly<{
  generatedAt: GeoLocationWeatherData['generatedAt'];
  nationalParks: Readonly<
    Partial<
      Record<
        keyof GeoLocationWeatherData['nationalParks'],
        TemperatureDataNationalPark
      >
    >
  >;
}>;

type TemperaturePointProperties = Pick<
  WeatherDataPoint,
  'id' | 'name' | 'populationRank'
> & {
  parkName: WeatherDataNationalPark['name'];
  temperature: Temperature['value'];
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
