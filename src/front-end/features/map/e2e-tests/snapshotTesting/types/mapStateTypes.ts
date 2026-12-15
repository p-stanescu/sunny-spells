import type { MapGeoJSONFeature } from 'maplibre-gl';

export type MapState = {
  zoom: number;
  renderedTemperatureFeatures: MapGeoJSONFeature[];
  renderedCityFeatures: MapGeoJSONFeature[];
  renderedTownFeatures: MapGeoJSONFeature[];
};
