import type { GeoJSONSourceSpecification } from 'maplibre-gl';
import { createTemperaturePointLabelLayer } from './createTemperaturePointLayers.ts';
import {
  TEMPERATURE_POINT_LAYER_TIERS,
  TEMPERATURE_POINTS_SOURCE_ID,
} from './temperaturePointLayerConfiguration.ts';
import type { TemperaturePointFeatureCollection } from '../../../temperature-points/display-temperatures/types/temperatureTypes.ts';
import type {
  TemperaturePointMapOperations,
  TemperaturePointSource,
} from './types/temperatureRenderingTypes.ts';

function isTemperaturePointSource(
  source: unknown,
): source is TemperaturePointSource {
  const sourceCanBeUpdated =
    typeof source === 'object' &&
    source !== null &&
    'setData' in source &&
    typeof source.setData === 'function';

  return sourceCanBeUpdated;
}

/** Updates existing readings, or adds the source and layers when points arrive. */
export function applyTemperaturePoints(
  map: TemperaturePointMapOperations,
  temperaturePointFeatureCollection: TemperaturePointFeatureCollection,
): void {
  const existingTemperatureSource = map.getSource(TEMPERATURE_POINTS_SOURCE_ID);

  const temperaturePointsNeedAdding =
    existingTemperatureSource === undefined &&
    temperaturePointFeatureCollection.features.length > 0;

  if (isTemperaturePointSource(existingTemperatureSource) === true) {
    existingTemperatureSource.setData(temperaturePointFeatureCollection);
  } else if (temperaturePointsNeedAdding === true) {
    const sourceSpecification: GeoJSONSourceSpecification = {
      type: 'geojson',
      data: temperaturePointFeatureCollection,
    };

    map.addSource(TEMPERATURE_POINTS_SOURCE_ID, sourceSpecification);

    // Keep park names above weather pills in the symbol placement priority.
    const parkLabelLayer = map.getLayer?.('national-park-boundaries-label');

    const beforeLayerId = parkLabelLayer
      ? 'national-park-boundaries-label'
      : undefined;

    for (const layerTier of TEMPERATURE_POINT_LAYER_TIERS) {
      const labelLayer = createTemperaturePointLabelLayer(layerTier);

      map.addLayer(labelLayer, beforeLayerId);
    }
  }
}
