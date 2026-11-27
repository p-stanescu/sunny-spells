import type { MapGeoJSONFeature } from 'maplibre-gl';

export type MapCaptureDetails = {
  captured: boolean;
  candidates: unknown[];
};

export type MapState = {
  zoom: number;
  renderedBoundaryFeatures: MapGeoJSONFeature[];
  renderedTemperatureFeatures: MapGeoJSONFeature[];
  renderedCityFeatures: MapGeoJSONFeature[];
  renderedTownFeatures: MapGeoJSONFeature[];
};
