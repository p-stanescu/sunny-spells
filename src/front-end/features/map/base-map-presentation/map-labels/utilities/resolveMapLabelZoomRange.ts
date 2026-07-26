import type {
  MapLabelZoomConfiguration,
  MapLabelZoomRange,
} from '../types/mapLabelTypes.ts';

/**
 * Resolves a label style's optional zoom limits to the complete map zoom range.
 *
 * @param configuration - The optional minimum and maximum map-label zoom levels.
 * @returns A `MapLabelZoomRange`, defaulting to zoom levels zero through 24.
 */
export function resolveMapLabelZoomRange({
  maxZoom,
  minZoom,
}: MapLabelZoomConfiguration): MapLabelZoomRange {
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
