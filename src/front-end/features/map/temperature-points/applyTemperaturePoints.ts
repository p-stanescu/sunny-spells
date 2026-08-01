import { createTemperaturePointCircleLayer } from './createTemperaturePointCircleLayer.ts';
import { createTemperaturePointFeatureCollection } from './createTemperaturePointFeatureCollection.ts';
import { createTemperaturePointLabelLayer } from './createTemperaturePointLabelLayer.ts';
import {
  TEMPERATURE_POINT_LAYER_TIERS,
  TEMPERATURE_POINTS_SOURCE_ID,
} from './temperaturePointLayerConfiguration.ts';
import type {
  TemperatureData,
  TemperaturePointMap,
  TemperaturePointSource,
  TemperaturePointSourceSpecification,
} from './temperaturePointTypes.ts';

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
 * The map dependency is a narrow port rather than a MapLibre type. No source
 * or layers are added when the data contains no temperature points.
 *
 * @param map - The dependency-inverted map operations used by this concern.
 * @param temperatureData - Current temperature readings grouped by park.
 * @returns `void`; the source and presentation layers are added once.
 */
export function applyTemperaturePoints(
  map: TemperaturePointMap,
  temperatureData: TemperatureData,
): void {
  const temperaturePointFeatureCollection =
    createTemperaturePointFeatureCollection(temperatureData);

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

  map.addSource(TEMPERATURE_POINTS_SOURCE_ID, sourceSpecification);

  for (const layerTier of TEMPERATURE_POINT_LAYER_TIERS) {
    const circleLayer = createTemperaturePointCircleLayer(layerTier);

    const labelLayer = createTemperaturePointLabelLayer(layerTier);

    map.addLayer(circleLayer);
    map.addLayer(labelLayer);
  }
}
