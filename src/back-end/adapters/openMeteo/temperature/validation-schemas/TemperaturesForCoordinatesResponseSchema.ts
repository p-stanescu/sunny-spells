import { z } from 'zod';

import { CurrentTemperatureResponseSchema } from './CurrentTemperatureResponseSchema.ts';

export const TemperaturesForCoordinatesResponseSchema = z.array(
  CurrentTemperatureResponseSchema,
);

export type GetTemperaturesForCoordinatesResult = z.infer<
  typeof TemperaturesForCoordinatesResponseSchema
>;
