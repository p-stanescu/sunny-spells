import type { NationalPark } from '../../../../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';
import type {
  GeoJsonFeature,
  GeoJsonFeatureCollection,
} from '../../../../geo-json/types/geoJsonTypes.ts';
import type { NationalParkBoundaryFeatureCollection } from '../../../../national-park-boundary/display-national-parks/types/nationalParkTypes.ts';

export type NationalParkLabelFeatureCollection = GeoJsonFeatureCollection<
  GeoJsonFeature<
    {
      type: 'Point';
      coordinates: [number, number];
    },
    Pick<NationalPark, 'id' | 'name'> & { label: string; minZoom: number }
  >
>;

export type NationalParkBoundaries = {
  type: 'geojson';
  data:
    | NationalParkBoundaryFeatureCollection
    | NationalParkLabelFeatureCollection;
};

type NationalParkBoundaryLayer<LayerType extends string> = {
  id: string;
  type: LayerType;
  source: string;
};

export type NationalParkBoundaryFillLayer =
  NationalParkBoundaryLayer<'fill'> & {
    paint: {
      'fill-color': string;
      'fill-opacity': number;
    };
  };

export type NationalParkBoundaryOutlineLayer =
  NationalParkBoundaryLayer<'line'> & {
    paint: {
      'line-color': string;
      'line-width': [
        'interpolate',
        ['linear'],
        ['zoom'],
        number,
        number,
        number,
        number,
      ];
    };
    layout: {
      'line-cap': 'round';
      'line-join': 'round';
    };
  };

export type NationalParkBoundaryLabelLayer =
  NationalParkBoundaryLayer<'symbol'> & {
    minzoom: number;
    filter: ['>=', ['zoom'], ['get', 'minZoom']];
    layout: {
      'text-field': ['get', 'label'];
      'text-font': string[];
      'text-max-width': number;
      'text-padding': number;
      'text-variable-anchor': Array<
        'center' | 'top' | 'bottom' | 'left' | 'right'
      >;
    };
    paint: {
      'text-color': string;
      'text-halo-color': string;
      'text-halo-width': number;
    };
  };

/**
 * The map instance used to display national-park boundaries.
 *
 * This structural type lists only the map methods this concern calls. It does
 * not create, copy, or wrap the runtime map instance.
 */
export type MapInstance = {
  getSource(sourceId: string): unknown;
  addSource(
    sourceId: string,
    nationalParkBoundaries: NationalParkBoundaries,
  ): unknown;
  addLayer(
    layer:
      | NationalParkBoundaryFillLayer
      | NationalParkBoundaryOutlineLayer
      | NationalParkBoundaryLabelLayer,
  ): unknown;
};

export type { NationalParkBoundaryFeatureCollection } from '../../../../national-park-boundary/display-national-parks/types/nationalParkTypes.ts';
