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

export type NationalParkBoundary = {
  id: string;
  name: string;
  boundary: NationalParkBoundaryGeometry;
};

export type NationalParkBoundaries = NationalParkBoundary[];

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

export type DisplayNationalParkBoundaries<MapInstance> = (
  map: MapInstance,
  nationalParkBoundaries: NationalParkBoundaries,
) => void;

export type NationalParkBoundaryMapOperations = {
  getSource(sourceId: string): unknown;
  addSource(
    sourceId: string,
    source: NationalParkBoundarySourceSpecification,
  ): unknown;
  addLayer(
    layer: NationalParkBoundaryFillLayer | NationalParkBoundaryOutlineLayer,
  ): unknown;
};
