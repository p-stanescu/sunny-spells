import { z } from 'zod';

import type {
  NationalParkBoundaries,
  NationalParkBoundary,
} from './nationalParkBoundaryTypes.ts';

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
 * Selects every park that contains displayable boundary geometry.
 *
 * @param nationalParks - The validated parks returned by the weather cache.
 * @returns Park identities and geometries for every available boundary.
 */
function selectNationalParkBoundaries(
  nationalParks: Record<string, z.infer<typeof nationalParkSchema>>,
): NationalParkBoundaries {
  const nationalParkList = Object.values(nationalParks);

  const nationalParkBoundaries: NationalParkBoundary[] = [];

  for (const nationalPark of nationalParkList) {
    const { boundary, id, name } = nationalPark;

    if (boundary === undefined) {
      continue;
    }

    const nationalParkBoundary: NationalParkBoundary = {
      id,
      name,
      boundary,
    };

    nationalParkBoundaries.push(nationalParkBoundary);
  }

  return nationalParkBoundaries;
}

/**
 * Retrieves and validates every available national-park boundary from the
 * backend weather cache.
 *
 * @returns All available national-park identities and polygon geometries.
 * @throws An `Error` when the request fails or its response is invalid.
 */
export async function getNationalParkBoundaries(): Promise<NationalParkBoundaries> {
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

  const nationalParkBoundaries = selectNationalParkBoundaries(nationalParks);

  return nationalParkBoundaries;
}
