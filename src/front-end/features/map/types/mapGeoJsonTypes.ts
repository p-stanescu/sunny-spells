import type { GeoLocationWeatherData } from '../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';

type NationalPark = GeoLocationWeatherData['nationalParks'][string];

export type GeoJsonFeature<Properties, Geometry> = {
  type: 'Feature';
  properties: Properties;
  geometry: Geometry;
};

export type GeoJsonFeatureCollection<Feature> = Readonly<{
  type: 'FeatureCollection';
  features: ReadonlyArray<Feature>;
}>;

export type NationalParkWithBoundary = NationalPark & {
  boundary: NonNullable<NationalPark['boundary']>;
};

export type NationalParkBoundaryFeature = GeoJsonFeature<
  {
    id: string;
    name: string;
  },
  NationalParkWithBoundary['boundary']
>;

export type NationalParkBoundaryFeatureCollection =
  GeoJsonFeatureCollection<NationalParkBoundaryFeature>;

export type WeatherPointFeature = GeoJsonFeature<
  {
    id: string;
    name: string;
    parkName: string;
    populationRank: number;
    temperature: number;
    temperatureLabel: string;
  },
  {
    type: 'Point';
    coordinates: [number, number];
  }
>;

export type WeatherPointFeatureCollection =
  GeoJsonFeatureCollection<WeatherPointFeature>;

export type GeoJsonSourceSpecification<FeatureCollection> = {
  type: 'geojson';
  data: FeatureCollection;
};

export type GeoJsonDataSource<FeatureCollection> = {
  setData(data: FeatureCollection): unknown;
};

export type UpdateMapSourceParameters<FeatureCollection> = {
  source: GeoJsonDataSource<FeatureCollection> | undefined;
  weatherData: GeoLocationWeatherData;
};
