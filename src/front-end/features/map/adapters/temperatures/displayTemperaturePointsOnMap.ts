import type { GeoJSONSource } from 'maplibre-gl';
import { failure, success } from '../../../../../result-utils/result.ts';
import type { TemperaturePointMap } from './types/temperatureRenderingTypes.ts';
import type { TemperaturePointFeatureCollection } from '../../temperature-points/display-temperatures/types/temperatureTypes.ts';
import type { TemperatureDisplayResult } from '../../temperature-points/types/temperatureDisplayTypes.ts';
import { NATIONAL_PARK_BOUNDARY_LABEL_LAYER } from '../national-parks/nationalParkBoundaryLayerConfiguration.ts';
import { createTemperaturePointLayer } from './createTemperaturePointLayer.ts';
import {
  TEMPERATURE_POINT_LAYER_TIERS,
  TEMPERATURE_POINTS_SOURCE_ID,
} from './temperaturePointLayerConfiguration.ts';

/**
 * Creates layers once, then updates their source. Results cover invocation
 * failures; asynchronous rendering errors also reach the map's error listener.
 */
export async function displayTemperaturePointsOnMap(
  map: TemperaturePointMap,
  temperaturePoints: TemperaturePointFeatureCollection,
): Promise<TemperatureDisplayResult> {
  try {
    const temperatureSource = map.getSource<GeoJSONSource>(
      TEMPERATURE_POINTS_SOURCE_ID,
    );

    if (temperatureSource !== undefined) {
      await temperatureSource.setData(temperaturePoints);
    } else {
      map.addSource(TEMPERATURE_POINTS_SOURCE_ID, {
        type: 'geojson',
        data: temperaturePoints,
      });

      // Keep park names above temperature markers in the label placement priority.
      const parkLabelLayerId = map.getLayer(
        NATIONAL_PARK_BOUNDARY_LABEL_LAYER.id,
      )?.id;

      for (const layerTier of TEMPERATURE_POINT_LAYER_TIERS) {
        const temperatureLayer = createTemperaturePointLayer(layerTier);
        map.addLayer(temperatureLayer, parkLabelLayerId);
      }
    }

    return success(null);
  } catch (error: unknown) {
    return failure(error);
  }
}
