import { z } from 'zod';

import type { NationalParks } from './nationalParkBoundaryTypes.ts';

const geoJsonPositionSchema = z.tuple([z.number(), z.number()]);

const geoJsonLinearRingSchema = z.array(geoJsonPositionSchema);

const geoJsonPolygonCoordinatesSchema = z.array(geoJsonLinearRingSchema);

const geoJsonMultiPolygonCoordinatesSchema = z.array(
  geoJsonPolygonCoordinatesSchema,
);

const nationalParkBoundaryGeometrySchema = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('Polygon'),
    coordinates: geoJsonPolygonCoordinatesSchema,
  }),
  z.object({
    type: z.literal('MultiPolygon'),
    coordinates: geoJsonMultiPolygonCoordinatesSchema,
  }),
]);

const nationalParkSchema = z.object({
  id: z.string(),
  name: z.string(),
  boundary: nationalParkBoundaryGeometrySchema.optional(),
});

const weatherCacheResponseSchema = z.object({
  data: z.object({
    nationalParks: z.record(z.string(), nationalParkSchema),
  }),
});

/**
 * Retrieves and validates every available national-park boundary from the
 * backend weather cache.
 *
 * @returns The validated national parks returned by the backend.
 * @throws An `Error` when the request fails or its response is invalid.
 */
export async function getNationalParkBoundaries(): Promise<NationalParks> {
  const response = await fetch('/dev/weather-cache');

  if (!response.ok) {
    throw new Error(
      `National park boundary request failed with status ${response.status}`,
    );
  }

  const responseData: unknown = await response.json();

  const validationResult = weatherCacheResponseSchema.safeParse(responseData);

  if (!validationResult.success) {
    throw new Error('National park boundary response was invalid');
  }

  const { nationalParks } = validationResult.data.data;

  return nationalParks;
}
