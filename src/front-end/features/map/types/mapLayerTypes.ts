import type {
  GeoJsonSourceSpecification,
  NationalParkBoundaryFeatureCollection,
} from './mapGeoJsonTypes.ts';

type MapLayerSpecification<LayerType extends string> = {
  id: string;
  type: LayerType;
  source: string;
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
