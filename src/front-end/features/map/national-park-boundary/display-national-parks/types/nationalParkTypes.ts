import type {
  NationalPark,
  NationalParkKey,
} from '../../../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';
import type {
  GeoJsonFeature,
  GeoJsonFeatureCollection,
} from '../../../geo-json/types/geoJsonTypes.ts';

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

export type NationalParkBoundaryProperties = Pick<NationalPark, 'id' | 'name'>;

export type NationalParkBoundaryFeature = GeoJsonFeature<
  NationalParkBoundaryGeometry,
  NationalParkBoundaryProperties
>;

export type NationalParkBoundaryFeatureCollection =
  GeoJsonFeatureCollection<NationalParkBoundaryFeature>;
