import axios from 'axios';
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

const nationalParkBoundaryResponseSchema = z.object({
  data: z.object({
    generatedAt: z.string(),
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
  const response = await axios.get<unknown>('/dev/weather-cache');

  const validationResult = nationalParkBoundaryResponseSchema.safeParse(
    response.data,
  );

  if (!validationResult.success) {
    throw new Error('National park boundary response was invalid');
  }

  const { nationalParks } = validationResult.data.data;

  return nationalParks;
}
