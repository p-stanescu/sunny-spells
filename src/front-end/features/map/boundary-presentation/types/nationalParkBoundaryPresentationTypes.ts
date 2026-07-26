import type { NationalParkBoundaryGeoJsonSourceSpecification } from './nationalParkBoundaryGeoJsonTypes.ts';

type NationalParkBoundaryLayerSpecification<LayerType extends string> = {
  id: string;
  type: LayerType;
  source: string;
};

type NationalParkBoundaryZoomValueExpression = [
  'interpolate',
  ['linear'],
  ['zoom'],
  number,
  number,
  number,
  number,
];

export type NationalParkBoundaryFillLayerSpecification =
  NationalParkBoundaryLayerSpecification<'fill'> & {
    paint: {
      'fill-color': string;
      'fill-opacity': number;
    };
  };

export type NationalParkBoundaryOutlineLayerSpecification =
  NationalParkBoundaryLayerSpecification<'line'> & {
    paint: {
      'line-color': string;
      'line-opacity': number;
      'line-width': NationalParkBoundaryZoomValueExpression;
    };
    layout: {
      'line-cap': 'round';
      'line-join': 'round';
    };
  };

export type NationalParkBoundaryLayerMap = {
  getSource(sourceId: string): unknown;
  addSource(
    sourceId: string,
    source: NationalParkBoundaryGeoJsonSourceSpecification,
  ): unknown;
  addLayer(
    layer:
      | NationalParkBoundaryFillLayerSpecification
      | NationalParkBoundaryOutlineLayerSpecification,
  ): unknown;
};
