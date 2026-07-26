import type { WeatherPointGeoJsonSourceSpecification } from './weatherPointGeoJsonTypes.ts';

type WeatherPointLayerSpecification<LayerType extends string> = {
  id: string;
  type: LayerType;
  source: string;
  minzoom: number;
  maxzoom: number;
};

type WeatherPointZoomValueExpression = [
  'interpolate',
  ['linear'],
  ['zoom'],
  number,
  number,
  number,
  number,
];

type PopulationRankFilter = ['<=', ['get', 'populationRank'], number];

export type WeatherPointCircleLayerSpecification =
  WeatherPointLayerSpecification<'circle'> & {
    filter: PopulationRankFilter;
    paint: {
      'circle-color': string;
      'circle-radius': WeatherPointZoomValueExpression;
      'circle-stroke-color': string;
      'circle-stroke-width': WeatherPointZoomValueExpression;
    };
  };

export type WeatherPointLabelLayerSpecification =
  WeatherPointLayerSpecification<'symbol'> & {
    filter: PopulationRankFilter;
    layout: {
      'symbol-sort-key': ['get', 'populationRank'];
      'text-allow-overlap': boolean;
      'text-field': ['get', 'temperatureLabel'];
      'text-ignore-placement': boolean;
      'text-offset': [number, number];
      'text-size': WeatherPointZoomValueExpression;
    };
    paint: {
      'text-color': string;
      'text-halo-blur': number;
      'text-halo-color': string;
      'text-halo-width': number;
    };
  };

export type WeatherPointLayerMap = {
  getSource(sourceId: string): unknown;
  addSource(
    sourceId: string,
    source: WeatherPointGeoJsonSourceSpecification,
  ): unknown;
  addLayer(
    layer:
      | WeatherPointCircleLayerSpecification
      | WeatherPointLabelLayerSpecification,
  ): unknown;
};

export type WeatherPointLayerTier = Readonly<{
  circleLayerId: string;
  labelLayerId: string;
  maxPopulationRank: number;
  minZoom: number;
  maxZoom: number;
}>;
