import type { FeatureCollection } from 'geojson';
import type {
  LngLat,
  MapGeoJSONFeature,
  StyleSpecification,
} from 'maplibre-gl';

export type MapCaptureDetails = {
  captured: boolean;
  candidates: unknown[];
};

export type MapState = {
  center: Pick<LngLat, 'lng' | 'lat'>;
  zoom: number;
  bearing: number;
  pitch: number;
  styleLoaded: boolean;
  tilesLoaded: boolean;
  sources: StyleSpecification['sources'];
  layers: StyleSpecification['layers'];
  boundaryFeatures: FeatureCollection['features'];
  temperatureFeatures: FeatureCollection['features'];
  renderedBoundaryFeatures: MapGeoJSONFeature[];
  renderedTemperatureFeatures: MapGeoJSONFeature[];
  renderedCityFeatures: MapGeoJSONFeature[];
  renderedTownFeatures: MapGeoJSONFeature[];
};
