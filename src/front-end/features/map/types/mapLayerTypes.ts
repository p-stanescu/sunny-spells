import type {
  GeoJsonSourceSpecification,
  NationalParkBoundaryFeatureCollection,
  WeatherPointFeatureCollection,
} from './mapGeoJsonTypes.ts';

type MapLayerSpecification<LayerType extends string> = {
  id: string;
  type: LayerType;
  source: string;
};

type ZoomRangedMapLayerSpecification<LayerType extends string> =
  MapLayerSpecification<LayerType> & {
    minzoom: number;
    maxzoom: number;
  };

type MapLayerInitializer<FeatureCollection, LayerSpecification> = {
  getSource(sourceId: string): unknown;
  addSource(
    sourceId: string,
    source: GeoJsonSourceSpecification<FeatureCollection>,
  ): unknown;
  addLayer(layer: LayerSpecification): unknown;
};

export type MapLabelStyle = {
  minZoom?: number;
  maxZoom?: number;
  textSize?: unknown;
  iconSize?: unknown;
};

export type MapLabelZoomRange = {
  minimumZoom: number;
  maximumZoom: number;
};

export type MapLabelStyler = {
  getLayer(layerId: string): unknown;
  setLayoutProperty(
    layerId: string,
    propertyName: string,
    value: unknown,
  ): unknown;
  setLayerZoomRange(layerId: string, minZoom: number, maxZoom: number): unknown;
};

export type ZoomValueExpression = [
  'interpolate',
  ['linear'],
  ['zoom'],
  number,
  number,
  number,
  number,
];

export type PopulationRankFilter = ['<=', ['get', 'populationRank'], number];

export type NationalParkBoundaryFillLayerSpecification =
  MapLayerSpecification<'fill'> & {
    paint: {
      'fill-color': string;
      'fill-opacity': number;
    };
  };

export type NationalParkBoundaryOutlineLayerSpecification =
  MapLayerSpecification<'line'> & {
    paint: {
      'line-color': string;
      'line-opacity': number;
      'line-width': ZoomValueExpression;
    };
    layout: {
      'line-cap': 'round';
      'line-join': 'round';
    };
  };

export type NationalParkBoundaryLayerMap = MapLayerInitializer<
  NationalParkBoundaryFeatureCollection,
  | NationalParkBoundaryFillLayerSpecification
  | NationalParkBoundaryOutlineLayerSpecification
>;

export type WeatherPointCircleLayerSpecification =
  ZoomRangedMapLayerSpecification<'circle'> & {
    filter: PopulationRankFilter;
    paint: {
      'circle-color': string;
      'circle-radius': ZoomValueExpression;
      'circle-stroke-color': string;
      'circle-stroke-width': ZoomValueExpression;
    };
  };

export type WeatherPointLabelLayerSpecification =
  ZoomRangedMapLayerSpecification<'symbol'> & {
    filter: PopulationRankFilter;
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

export type WeatherPointLayerMap = MapLayerInitializer<
  WeatherPointFeatureCollection,
  WeatherPointCircleLayerSpecification | WeatherPointLabelLayerSpecification
>;

export type WeatherPointLayerTier = Readonly<{
  circleLayerId: string;
  labelLayerId: string;
  maxPopulationRank: number;
  minZoom: number;
  maxZoom: number;
}>;
