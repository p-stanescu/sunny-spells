import { z } from 'zod';

import { CurrentTemperatureResponseSchema } from './CurrentTemperatureResponseSchema.ts';

/**
Validates an OpenMeteo response containing current temperatures for multiple
coordinates and transforms each entry into a temperature.

The adapter applies the expected response length before validation.
*/
export const TemperaturesForCoordinatesResponseSchema = z.array(
  CurrentTemperatureResponseSchema,
);

/** Validated temperatures returned by the OpenMeteo adapter. */
export type GetTemperaturesForCoordinatesResult = z.infer<
  typeof TemperaturesForCoordinatesResponseSchema
>;
