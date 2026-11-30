import type { MapGeoJSONFeature, SymbolLayerSpecification } from 'maplibre-gl';

export type RenderedTemperatureMarker = {
  geometry: MapGeoJSONFeature['geometry'];
  temperatureLabel: string | undefined;
  markerImage: NonNullable<SymbolLayerSpecification['layout']>['icon-image'];
};
