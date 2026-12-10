import { z } from 'zod';

import { CurrentTemperatureResponseSchema } from './CurrentTemperatureResponseSchema.ts';

/**
Defines the response structure for multiple coordinates and transforms each
valid entry into a temperature.

The adapter adds the expected array length to this schema, then calls validate
once to check both the response structure and the number of entries.
*/
export const TemperaturesForCoordinatesResponseSchema = z.array(
  CurrentTemperatureResponseSchema,
);

/** Validated temperatures returned by the OpenMeteo adapter. */
export type GetTemperaturesForCoordinatesResult = z.infer<
  typeof TemperaturesForCoordinatesResponseSchema
>;
