import type { GeoLocationWeatherData } from '../../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';

type NationalPark = GeoLocationWeatherData['nationalParks'][string];

type NationalParkBoundaryFeatureProperties = {
  id: string;
  name: string;
};

export type NationalParkWithBoundary = NationalPark & {
  boundary: NonNullable<NationalPark['boundary']>;
};

export type NationalParkBoundaryFeature = {
  type: 'Feature';
  properties: NationalParkBoundaryFeatureProperties;
  geometry: NationalParkWithBoundary['boundary'];
};

export type NationalParkBoundaryFeatureCollection = Readonly<{
  type: 'FeatureCollection';
  features: ReadonlyArray<NationalParkBoundaryFeature>;
}>;

export type NationalParkBoundaryGeoJsonSourceSpecification = {
  type: 'geojson';
  data: NationalParkBoundaryFeatureCollection;
};

type NationalParkBoundaryGeoJsonDataSource = {
  setData(data: NationalParkBoundaryFeatureCollection): unknown;
};

export type UpdateNationalParkBoundarySourceParameters = {
  source: NationalParkBoundaryGeoJsonDataSource | undefined;
  weatherData: GeoLocationWeatherData;
};
