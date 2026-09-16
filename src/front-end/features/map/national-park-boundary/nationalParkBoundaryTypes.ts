import type { NationalParkKey } from '../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';
import type {
  GeoJsonFeature,
  GeoJsonFeatureCollection,
} from '../geo-json/types/geoJsonTypes.ts';

type Longitude = number;

type Latitude = number;

type GeoJsonPosition = Readonly<[Longitude, Latitude]>;

type GeoJsonLinearRing = ReadonlyArray<GeoJsonPosition>;

type GeoJsonPolygonCoordinates = ReadonlyArray<GeoJsonLinearRing>;

type GeoJsonMultiPolygonCoordinates = ReadonlyArray<GeoJsonPolygonCoordinates>;

export type NationalParkBoundaryGeometry = Readonly<
  | {
      type: 'Polygon';
      coordinates: GeoJsonPolygonCoordinates;
    }
  | {
      type: 'MultiPolygon';
      coordinates: GeoJsonMultiPolygonCoordinates;
    }
>;

export type NationalParkBoundaryConfiguration = Readonly<
  Partial<Record<NationalParkKey, NationalParkBoundaryGeometry>>
>;

export type NationalParkBoundaryProperties = {
  id: string;
  name: string;
};

export type NationalParkBoundaryFeature = GeoJsonFeature<
  NationalParkBoundaryGeometry,
  NationalParkBoundaryProperties
>;

export type NationalParkBoundaryFeatureCollection =
  GeoJsonFeatureCollection<NationalParkBoundaryFeature>;

export type NationalParkLabelFeatureCollection = GeoJsonFeatureCollection<
  GeoJsonFeature<
    {
      type: 'Point';
      coordinates: [number, number];
    },
    { id: string; name: string; label: string; minZoom: number }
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
      'line-opacity': number;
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
      'text-size': number;
      'text-max-width': number;
      'text-padding': number;
      'text-variable-anchor': Array<
        'center' | 'top' | 'bottom' | 'left' | 'right'
      >;
      'text-allow-overlap': false;
      'text-ignore-placement': false;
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
