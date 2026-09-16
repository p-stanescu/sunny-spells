import type {
  GeoJsonFeature,
  GeoJsonFeatureCollection,
} from '../geo-json/types/geoJsonTypes.ts';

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

export type TemperaturePointSourceSpecification = {
  type: 'geojson';
  data: TemperaturePointFeatureCollection;
};

export type TemperaturePointSource = {
  setData(data: TemperaturePointFeatureCollection): unknown;
};

export type TemperaturePointLayerTier = {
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

export type TemperaturePointLabelLayer = TemperaturePointLayer<'symbol'> & {
  layout: {
    'icon-image': string;
    'icon-optional': false;
    'text-optional': false;
    'icon-allow-overlap': false;
    'icon-ignore-placement': false;
    'icon-padding': number;
    'text-padding': number;
    'symbol-sort-key': ['get', 'populationRank'];
    'text-allow-overlap': boolean;
    'text-field': [
      'step',
      ['zoom'],
      ['get', 'temperatureLabel'],
      number,
      ['concat', ['get', 'name'], string, ['get', 'temperatureLabel']],
    ];
    'text-ignore-placement': boolean;
    'text-anchor': 'center';
    'text-max-width': number;
    'text-font': string[];
    'icon-text-fit': 'width';
    'icon-size': ZoomValueExpression;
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
  getLayer?(id: string): unknown;
  hasImage(id: string): boolean;
  addImage(
    id: string,
    image: { width: number; height: number; data: Uint8Array },
    options: {
      pixelRatio: number;
      stretchX: [number, number][];
      content: [number, number, number, number];
    },
  ): unknown;
  getSource(sourceId: string): unknown;
  addSource(
    sourceId: string,
    source: TemperaturePointSourceSpecification,
  ): unknown;
  addLayer(layer: TemperaturePointLabelLayer, beforeId?: string): unknown;
};
