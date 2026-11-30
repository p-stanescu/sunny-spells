import type { MapGeoJSONFeature, SymbolLayerSpecification } from 'maplibre-gl';

export type RenderedTemperatureMarker = {
  geometry: MapGeoJSONFeature['geometry'];
  temperatureLabel: string | undefined;
  markerImage: NonNullable<SymbolLayerSpecification['layout']>['icon-image'];
};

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
