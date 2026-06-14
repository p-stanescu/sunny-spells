import { z } from 'zod';

export const CurrentTemperatureResponseSchema = z
  .object({
    current: z.object({
      time: z.string(),
      interval: z.number(),
      temperature_2m: z.number(),
    }),
  })
  .transform(({ current }) => current.temperature_2m);

export const CurrentTemperaturesResponseSchema = z.array(
  CurrentTemperatureResponseSchema,
);

export type GetCurrentTemperatureByCoordinatesResult = z.infer<
  typeof CurrentTemperatureResponseSchema
>;

export type GetCurrentTemperaturesForCoordinatesResult = z.infer<
  typeof CurrentTemperaturesResponseSchema
>;
