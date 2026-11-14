import type { FeatureCollection, Point } from 'geojson';
import type { Map } from 'maplibre-gl';
import type { NationalPark } from '../../../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';

export type NationalParkLabelFeatureCollection = FeatureCollection<
  Point,
  Pick<NationalPark, 'id' | 'name'> & { label: string; minZoom: number }
>;

/** Only source existence is inspected; rendering uses MapLibre's own signatures. */
export type MapInstance = Pick<Map, 'addSource' | 'addLayer'> & {
  getSource(sourceId: string): unknown;
};
