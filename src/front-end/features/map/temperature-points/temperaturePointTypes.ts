import type {
  GeoJsonFeature,
  GeoJsonFeatureCollection,
} from '../geo-json/geoJsonTypes.ts';

export type TemperatureDataPoint = {
  id: string;
  name: string;
  coordinate: {
    lat: number;
    lon: number;
  };
  populationRank: number;
  weather: {
    temperature: {
      value: number;
      unit: 'celsius';
    };
  };
};

export type TemperatureDataNationalPark = {
  name: string;
  points: TemperatureDataPoint[];
};

export type TemperatureData = {
  generatedAt: string;
  nationalParks: Record<string, TemperatureDataNationalPark>;
};

export type GetTemperatureData = () => Promise<TemperatureData>;

export type TemperatureDataState = {
  temperatureData: TemperatureData | undefined;
  isError: boolean;
  isLoading: boolean;
};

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

export type TemperaturePointSourceSpecification = {
  type: 'geojson';
  data: TemperaturePointFeatureCollection;
};

export type TemperaturePointSource = {
  setData(data: TemperaturePointFeatureCollection): unknown;
};

export type TemperaturePointLayerTier = {
  circleLayerId: string;
  labelLayerId: string;
  maxPopulationRank: number;
  minZoom: number;
  maxZoom: number;
};

export type PopulationRankFilter = ['<=', ['get', 'populationRank'], number];

type TemperaturePointLayer<LayerType extends string> = {
  id: string;
  type: LayerType;
  source: string;
  minzoom: number;
  maxzoom: number;
  filter: PopulationRankFilter;
};

type ZoomValueExpression = [
  'interpolate',
  ['linear'],
  ['zoom'],
  number,
  number,
  number,
  number,
];

export type TemperaturePointCircleLayer = TemperaturePointLayer<'circle'> & {
  paint: {
    'circle-color': string;
    'circle-radius': ZoomValueExpression;
    'circle-stroke-color': string;
    'circle-stroke-width': ZoomValueExpression;
  };
};

export type TemperaturePointLabelLayer = TemperaturePointLayer<'symbol'> & {
  layout: {
    'symbol-sort-key': ['get', 'populationRank'];
    'text-allow-overlap': boolean;
    'text-field': ['get', 'temperatureLabel'];
    'text-ignore-placement': boolean;
    'text-offset': [number, number];
    'text-size': ZoomValueExpression;
  };
  paint: {
    'text-color': string;
    'text-halo-blur': number;
    'text-halo-color': string;
    'text-halo-width': number;
  };
};

export type TemperaturePointMapOperations = {
  getSource(sourceId: string): unknown;
  addSource(
    sourceId: string,
    source: TemperaturePointSourceSpecification,
  ): unknown;
  addLayer(
    layer: TemperaturePointCircleLayer | TemperaturePointLabelLayer,
  ): unknown;
};
