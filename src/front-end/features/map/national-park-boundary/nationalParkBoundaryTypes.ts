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

export type NationalParkBoundaryData = {
  type: 'FeatureCollection';
  features: NationalParkBoundaryFeature[];
};

export type NationalParkBoundaries = {
  type: 'geojson';
  data: NationalParkBoundaryData;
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
