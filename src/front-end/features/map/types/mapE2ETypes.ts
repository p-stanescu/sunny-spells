export type InspectedMapLayer = {
  id: string;
  type: string;
  minzoom?: number;
  maxzoom?: number;
  filter?: unknown;
  layout?: Record<string, unknown>;
  paint?: Record<string, unknown>;
};

export type InspectedMapFeature = {
  properties: Record<string, unknown>;
  geometry?: unknown;
  layer?: {
    id: string;
  };
};

export type InspectedGeoJsonSource = {
  serialize(): {
    data: {
      features: InspectedMapFeature[];
    };
  };
};

export type MapPageE2EMap = {
  getCenter(): { lng: number; lat: number };
  getZoom(): number;
  getBearing(): number;
  getPitch(): number;
  isStyleLoaded(): boolean;
  areTilesLoaded(): boolean;
  getSource(sourceId: string): InspectedGeoJsonSource;
  getStyle(): {
    sources: Record<string, unknown>;
    layers: InspectedMapLayer[];
  };
  queryRenderedFeatures(options: { layers: string[] }): InspectedMapFeature[];
};

export type MapCaptureDetails = {
  captured: boolean;
  candidates: unknown[];
};

export type MapState = {
  center: {
    lng: number;
    lat: number;
  };
  zoom: number;
  bearing: number;
  pitch: number;
  styleLoaded: boolean;
  tilesLoaded: boolean;
  sources: Record<string, unknown>;
  layers: InspectedMapLayer[];
  boundaryFeatures: InspectedMapFeature[];
  weatherFeatures: InspectedMapFeature[];
  renderedBoundaryFeatures: InspectedMapFeature[];
  renderedWeatherFeatures: InspectedMapFeature[];
  renderedCityFeatures: InspectedMapFeature[];
};
