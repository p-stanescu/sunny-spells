import {
  failure,
  success,
  type Result,
} from '../../../../../../result-utils/result.ts';
import type { TemperaturePointFeatureCollection } from '../../../temperature-points/display-temperatures/types/temperatureTypes.ts';
import { applyTemperaturePoints } from './applyTemperaturePoints.ts';
import type { TemperaturePointDisplayMap } from './types/temperatureRenderingTypes.ts';
import temperatureMarkerUrl from '../../../../../assets/icons/temperature-location.webp';

/** Adds or updates temperature points, including clearing existing readings. */
export async function displayTemperaturePointsOnMap(
  map: TemperaturePointDisplayMap,
  temperaturePointFeatureCollection: TemperaturePointFeatureCollection,
  signal?: AbortSignal,
): Promise<Result<null, unknown>> {
  try {
    const markerId = 'weather-temperature-marker';

    const hasTemperatures =
      temperaturePointFeatureCollection.features.length > 0;

    if (hasTemperatures && map.hasImage(markerId) === false) {
      const markerImage = await map.loadImage(temperatureMarkerUrl);

      if (signal?.aborted === true) {
        return success(null);
      }

      if (map.hasImage(markerId) === false) {
        const markerOptions = { pixelRatio: markerImage.data.width / 24 };
        map.addImage(markerId, markerImage.data, markerOptions);
      }
    }

    applyTemperaturePoints(map, temperaturePointFeatureCollection);

    return success(null);
  } catch (error: unknown) {
    return failure(error);
  }
}
