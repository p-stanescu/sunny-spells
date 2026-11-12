import type { Result } from '../../../../../result-utils/result.ts';
import type { TemperaturePointFeatureCollection } from '../display-temperatures/types/temperatureTypes.ts';

export type TemperatureDisplayResult = Result<null, unknown>;

export type TemperatureDisplay = {
  displayTemperaturePoints: (
    temperaturePoints: TemperaturePointFeatureCollection,
  ) => Promise<TemperatureDisplayResult>;
};
