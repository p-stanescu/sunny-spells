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

export type NationalParkBoundaries = {
  type: 'geojson';
  data: NationalParkBoundaryFeatureCollection;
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
    layer: NationalParkBoundaryFillLayer | NationalParkBoundaryOutlineLayer,
  ): unknown;
};
