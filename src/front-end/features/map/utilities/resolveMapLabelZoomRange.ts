import type {
  MapLabelStyle,
  MapLabelZoomRange,
} from '../types/mapLayerTypes.ts';

export function resolveMapLabelZoomRange({
  maxZoom,
  minZoom,
}: MapLabelStyle): MapLabelZoomRange {
  const defaultMinimumZoom = 0;

  let minimumZoom = defaultMinimumZoom;

  if (minZoom !== undefined) {
    minimumZoom = minZoom;
  }

  const defaultMaximumZoom = 24;

  let maximumZoom = defaultMaximumZoom;

  if (maxZoom !== undefined) {
    maximumZoom = maxZoom;
  }

  const mapLabelZoomRange = {
    minimumZoom,
    maximumZoom,
  };

  return mapLabelZoomRange;
}
