import type {
  GeoJsonFeature,
  GeoJsonFeatureCollection,
} from '../../../geo-json/types/geoJsonTypes.ts';

export type TemperatureDataPoint = Readonly<{
  id: string;
  name: string;
  coordinate: Readonly<{
    lat: number;
    lon: number;
  }>;
  populationRank: number;
  weather: Readonly<{
    temperature: Readonly<{
      value: number;
      unit: 'celsius';
    }>;
  }>;
}>;

export type TemperatureDataNationalPark = Readonly<{
  name: string;
  points: ReadonlyArray<TemperatureDataPoint>;
}>;

export type TemperatureData = Readonly<{
  generatedAt: string;
  nationalParks: Readonly<Record<string, TemperatureDataNationalPark>>;
}>;

type TemperaturePointProperties = {
  id: string;
  name: string;
  parkName: string;
  populationRank: number;
  temperature: number;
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
