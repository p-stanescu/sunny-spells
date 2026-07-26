import type { GeoLocationWeatherData } from '../../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';

export type WeatherPointFeature = {
  type: 'Feature';
  properties: {
    id: string;
    name: string;
    parkName: string;
    populationRank: number;
    temperature: number;
    temperatureLabel: string;
  };
  geometry: {
    type: 'Point';
    coordinates: [number, number];
  };
};

export type WeatherPointFeatureCollection = Readonly<{
  type: 'FeatureCollection';
  features: ReadonlyArray<WeatherPointFeature>;
}>;

export type WeatherPointGeoJsonSourceSpecification = {
  type: 'geojson';
  data: WeatherPointFeatureCollection;
};

type WeatherPointGeoJsonDataSource = {
  setData(data: WeatherPointFeatureCollection): unknown;
};

export type UpdateWeatherPointSourceParameters = {
  source: WeatherPointGeoJsonDataSource | undefined;
  weatherData: GeoLocationWeatherData;
};
