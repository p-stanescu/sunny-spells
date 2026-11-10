import type {
  GeoJSONSourceSpecification,
  SymbolLayerSpecification,
} from 'maplibre-gl';
import type { TemperaturePointFeatureCollection } from '../../../../temperature-points/display-temperatures/types/temperatureTypes.ts';

export type TemperaturePointSource = {
  setData(data: TemperaturePointFeatureCollection): unknown;
};

export type TemperaturePointLayerTier = {
  labelLayerId: string;
  maxPopulationRank: number;
  minZoom: number;
  maxZoom: number;
};

export type TemperaturePointMapOperations = {
  getLayer?(id: string): unknown;
  getSource(sourceId: string): unknown;
  addSource(sourceId: string, source: GeoJSONSourceSpecification): unknown;
  addLayer(layer: SymbolLayerSpecification, beforeId?: string): unknown;
};

export type TemperaturePointDisplayMap = TemperaturePointMapOperations & {
  hasImage(id: string): boolean;
  loadImage(url: string): Promise<{ data: HTMLImageElement | ImageBitmap }>;
  addImage(
    id: string,
    image: HTMLImageElement | ImageBitmap,
    options: { pixelRatio: number },
  ): unknown;
};
