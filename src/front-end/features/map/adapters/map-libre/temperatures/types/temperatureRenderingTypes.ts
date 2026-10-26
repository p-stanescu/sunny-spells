import type { TemperaturePointFeatureCollection } from '../../../../temperature-points/display-temperatures/types/temperatureTypes.ts';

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
    'text-anchor': 'left';
    'text-max-width': number;
    'text-font': string[];
    'icon-text-fit': 'none';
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
  getSource(sourceId: string): unknown;
  addSource(
    sourceId: string,
    source: TemperaturePointSourceSpecification,
  ): unknown;
  addLayer(layer: TemperaturePointLabelLayer, beforeId?: string): unknown;
};

export type { TemperaturePointFeatureCollection } from '../../../../temperature-points/display-temperatures/types/temperatureTypes.ts';

export type TemperaturePointDisplayMap = TemperaturePointMapOperations & {
  hasImage(id: string): boolean;
  loadImage(url: string): Promise<{ data: HTMLImageElement | ImageBitmap }>;
  addImage(
    id: string,
    image: HTMLImageElement | ImageBitmap,
    options: { pixelRatio: number },
  ): unknown;
};
