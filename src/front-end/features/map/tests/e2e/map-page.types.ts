type InspectedMapLayer = {
  id: string;
  type: string;
  minzoom?: number;
  maxzoom?: number;
  filter?: unknown;
  layout?: Record<string, unknown>;
  paint?: Record<string, unknown>;
};

type InspectedMapFeature = {
  properties: Record<string, unknown>;
  geometry?: unknown;
  layer?: {
    id: string;
  };
};

type InspectedGeoJsonSource = {
  setData(data: unknown): void;
  serialize(): {
    data: {
      features: InspectedMapFeature[];
    };
  };
};

export type MapPageE2EMap = {
  project(coordinate: [number, number]): { x: number; y: number };
  getCenter(): { lng: number; lat: number };
  getZoom(): number;
  getBearing(): number;
  getPitch(): number;
  isStyleLoaded(): boolean;
  areTilesLoaded(): boolean;
  getSource(sourceId: string): InspectedGeoJsonSource | undefined;
  getStyle(): {
    sources: Record<string, unknown>;
    layers: InspectedMapLayer[];
  };
  jumpTo(options: {
    center: [longitude: number, latitude: number];
    zoom: number;
  }): void;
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
  temperatureFeatures: InspectedMapFeature[];
  renderedBoundaryFeatures: InspectedMapFeature[];
  renderedTemperatureFeatures: InspectedMapFeature[];
  renderedCityFeatures: InspectedMapFeature[];
  renderedTownFeatures: InspectedMapFeature[];
};
