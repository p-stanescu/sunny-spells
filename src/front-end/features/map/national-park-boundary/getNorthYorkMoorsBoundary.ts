import { z } from 'zod';

import type { NationalParkBoundary } from './nationalParkBoundaryTypes.ts';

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

const NORTH_YORK_MOORS_ID = 'north-york-moors';

/**
 * Retrieves and validates the North York Moors boundary from the backend
 * weather cache.
 *
 * @returns The available `NationalParkBoundary`, or `null` when the cache does
 * not contain the North York Moors boundary.
 * @throws An `Error` when the request fails or its response is invalid.
 */
export async function getNorthYorkMoorsBoundary(): Promise<NationalParkBoundary | null> {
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

  const nationalParkList = Object.values(nationalParks);

  let northYorkMoorsBoundary: NationalParkBoundary | null = null;

  for (const nationalPark of nationalParkList) {
    const isNorthYorkMoors = nationalPark.id === NORTH_YORK_MOORS_ID;

    if (!isNorthYorkMoors) {
      continue;
    }

    const { boundary } = nationalPark;

    if (boundary === undefined) {
      continue;
    }

    northYorkMoorsBoundary = {
      id: nationalPark.id,
      name: nationalPark.name,
      boundary,
    };
  }

  return northYorkMoorsBoundary;
}
