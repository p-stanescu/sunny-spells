import {
  failure,
  success,
  type Result,
} from '../../../../../../result-utils/result.ts';
import type { TemperaturePointFeatureCollection } from '../../../temperature-points/display-temperatures/types/temperatureTypes.ts';
import { applyTemperaturePoints } from './applyTemperaturePoints.ts';
import type { TemperaturePointMapOperations } from './types/temperatureRenderingTypes.ts';

/** Adds or updates temperature points, including clearing existing readings. */
export function displayTemperaturePointsOnMap(
  map: TemperaturePointMapOperations,
  temperaturePointFeatureCollection: TemperaturePointFeatureCollection,
): Result<null, unknown> {
  try {
    applyTemperaturePoints(map, temperaturePointFeatureCollection);

    return success(null);
  } catch (error: unknown) {
    return failure(error);
  }
}
