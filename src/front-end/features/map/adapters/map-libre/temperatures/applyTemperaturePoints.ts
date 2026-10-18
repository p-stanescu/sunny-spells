import {
  createTemperatureMarkerImage,
  TEMPERATURE_MARKER_IMAGE_ID,
} from './createTemperatureMarkerImage.ts';
import { createTemperaturePointLabelLayer } from './createTemperaturePointLayers.ts';
import {
  TEMPERATURE_POINT_LAYER_TIERS,
  TEMPERATURE_POINTS_SOURCE_ID,
} from './temperaturePointLayerConfiguration.ts';
import type {
  TemperaturePointFeatureCollection,
  TemperaturePointMapOperations,
  TemperaturePointSource,
  TemperaturePointSourceSpecification,
} from './types/temperatureRenderingTypes.ts';

/**
 * Determines whether an existing map source can receive updated GeoJSON.
 *
 * @param source - The unknown source returned through the map port.
 * @returns Whether the source exposes the required `setData` operation.
 */
function isTemperaturePointSource(
  source: unknown,
): source is TemperaturePointSource {
  const sourceIsObject = typeof source === 'object';

  if (!sourceIsObject) {
    return false;
  }

  if (source === null) {
    return false;
  }

  const sourceHasSetData = 'setData' in source;

  if (!sourceHasSetData) {
    return false;
  }

  const setDataIsFunction = typeof source.setData === 'function';

  return setDataIsFunction;
}

/**
 * Adds actual temperature data and every configured point and label layer.
 *
 * The supplied map is the existing instance typed with only this concern's
 * required operations. No source or layers are added when the data contains no
 * temperature points.
 *
 * @param map - The single map instance, typed only with the source and layer
 * operations required by temperature points.
 * @param temperaturePointFeatureCollection - Display-ready temperature point
 * GeoJSON.
 * @returns `void`; the source and presentation layers are added once.
 */
export function applyTemperaturePoints(
  map: TemperaturePointMapOperations,
  temperaturePointFeatureCollection: TemperaturePointFeatureCollection,
): void {
  const existingTemperatureSource = map.getSource(TEMPERATURE_POINTS_SOURCE_ID);

  const temperatureSourceCanBeUpdated = isTemperaturePointSource(
    existingTemperatureSource,
  );

  if (temperatureSourceCanBeUpdated) {
    existingTemperatureSource.setData(temperaturePointFeatureCollection);
    return;
  }

  const temperatureSourceExists = existingTemperatureSource !== undefined;

  if (temperatureSourceExists) {
    return;
  }

  const { features } = temperaturePointFeatureCollection;

  const temperaturePointsAreUnavailable = features.length === 0;

  if (temperaturePointsAreUnavailable) {
    return;
  }

  const sourceSpecification: TemperaturePointSourceSpecification = {
    type: 'geojson',
    data: temperaturePointFeatureCollection,
  };

  if (!map.hasImage(TEMPERATURE_MARKER_IMAGE_ID)) {
    map.addImage(TEMPERATURE_MARKER_IMAGE_ID, createTemperatureMarkerImage(), {
      pixelRatio: 2,
      stretchX: [[32, 40]],
      content: [32, 0, 44, 48],
    });
  }
  map.addSource(TEMPERATURE_POINTS_SOURCE_ID, sourceSpecification);

  for (const layerTier of TEMPERATURE_POINT_LAYER_TIERS) {
    const labelLayer = createTemperaturePointLabelLayer(layerTier);

    // Keep park names above weather pills in the symbol placement priority.
    if (map.getLayer?.('national-park-boundaries-label')) {
      map.addLayer(labelLayer, 'national-park-boundaries-label');
    } else {
      map.addLayer(labelLayer);
    }
  }
}
