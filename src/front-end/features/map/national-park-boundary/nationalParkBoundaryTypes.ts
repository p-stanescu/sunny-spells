import type {
  GeoJsonFeature,
  GeoJsonFeatureCollection,
} from '../geo-json/geoJsonTypes.ts';

export type GeoJsonPosition = [longitude: number, latitude: number];

export type GeoJsonLinearRing = GeoJsonPosition[];

export type GeoJsonPolygonCoordinates = GeoJsonLinearRing[];

export type GeoJsonMultiPolygonCoordinates = GeoJsonPolygonCoordinates[];

export type NationalParkBoundaryGeometry =
  | {
      type: 'Polygon';
      coordinates: GeoJsonPolygonCoordinates;
    }
  | {
      type: 'MultiPolygon';
      coordinates: GeoJsonMultiPolygonCoordinates;
    };

export type NationalPark = {
  id: string;
  name: string;
  boundary?: NationalParkBoundaryGeometry | undefined;
};

export type NationalParks = Record<string, NationalPark>;

export type GetNationalParkBoundaries = () => Promise<NationalParks>;

export type NationalParkBoundaryDataState = {
  nationalParks: NationalParks | undefined;
  isError: boolean;
  isLoading: boolean;
};

type NationalParkBoundaryProperties = {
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
