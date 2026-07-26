type InspectedMapLayer = {
  id: string;
  type: string;
  minzoom?: number;
  maxzoom?: number;
  layout?: Record<string, unknown>;
  paint?: Record<string, unknown>;
};

type InspectedMapFeature = {
  properties: Record<string, unknown>;
};

export type MapPageE2EMap = {
  getCenter(): { lng: number; lat: number };
  getZoom(): number;
  getBearing(): number;
  getPitch(): number;
  isStyleLoaded(): boolean;
  areTilesLoaded(): boolean;
  getStyle(): {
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
  layers: InspectedMapLayer[];
  renderedCityFeatures: InspectedMapFeature[];
  renderedTownFeatures: InspectedMapFeature[];
};
