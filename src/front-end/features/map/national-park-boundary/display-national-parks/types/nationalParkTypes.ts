import type {
  Feature,
  FeatureCollection,
  Polygon,
  MultiPolygon,
} from 'geojson';
import type {
  NationalPark,
  NationalParkKey,
} from '../../../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';

export type NationalParkBoundaryGeometry = Polygon | MultiPolygon;

export type NationalParkBoundaryConfiguration = Readonly<
  Partial<Record<NationalParkKey, NationalParkBoundaryGeometry>>
>;

export type NationalParkBoundaryProperties = Pick<NationalPark, 'id' | 'name'>;

export type NationalParkBoundaryFeature = Feature<
  NationalParkBoundaryGeometry,
  NationalParkBoundaryProperties
>;

export type NationalParkBoundaryFeatureCollection = FeatureCollection<
  NationalParkBoundaryGeometry,
  NationalParkBoundaryProperties
>;
