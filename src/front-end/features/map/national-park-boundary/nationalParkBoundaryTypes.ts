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

export type GetNationalParkBoundaries =
  () => Promise<NationalParkBoundaryFeatureCollection>;

export type NationalParkBoundaryLayerState = {
  isError: boolean;
  isLoading: boolean;
};

export type NationalParkBoundaryFeature = {
  type: 'Feature';
  properties: {
    id: string;
    name: string;
  };
  geometry: NationalParkBoundaryGeometry;
};

export type NationalParkBoundaryFeatureCollection = {
  type: 'FeatureCollection';
  features: NationalParkBoundaryFeature[];
};

export type NationalParkBoundarySourceSpecification = {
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
    source: NationalParkBoundarySourceSpecification,
  ): unknown;
  addLayer(
    layer: NationalParkBoundaryFillLayer | NationalParkBoundaryOutlineLayer,
  ): unknown;
};
