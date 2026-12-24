import type { Feature, FeatureCollection, Point } from 'geojson';
import type { Map } from 'maplibre-gl';
import type { NationalPark } from '../../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';

type NationalParkLabel = {
  readonly id: NationalPark['id'];
  readonly name: NationalPark['name'];
  label: string;
  minZoom: number;
};

export type NationalParkLabelFeature = Feature<Point, NationalParkLabel>;

export type NationalParkLabelFeatureCollection = FeatureCollection<
  Point,
  NationalParkLabel
>;

/** Only source existence is inspected; rendering uses MapLibre's own signatures. */
export type MapInstance = {
  getSource(sourceId: string): unknown;
  addSource: Map['addSource'];
  addLayer: Map['addLayer'];
};
