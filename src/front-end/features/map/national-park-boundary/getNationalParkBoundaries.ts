import { z } from 'zod';

import type {
  NationalParkBoundaryFeature,
  NationalParkBoundaryFeatureCollection,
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
 * Converts validated parks with boundary geometry into display-ready GeoJSON.
 *
 * @param nationalParks - The validated parks returned by the weather cache.
 * @returns A feature collection containing every available park boundary.
 */
function createBoundaryFeatureCollection(
  nationalParks: Record<string, z.infer<typeof nationalParkSchema>>,
): NationalParkBoundaryFeatureCollection {
  const nationalParkList = Object.values(nationalParks);

  const boundaryFeatures: NationalParkBoundaryFeature[] = [];

  for (const nationalPark of nationalParkList) {
    const { boundary, id, name } = nationalPark;

    if (boundary === undefined) {
      continue;
    }

    const boundaryFeature: NationalParkBoundaryFeature = {
      type: 'Feature',
      properties: {
        id,
        name,
      },
      geometry: boundary,
    };

    boundaryFeatures.push(boundaryFeature);
  }

  const boundaryFeatureCollection: NationalParkBoundaryFeatureCollection = {
    type: 'FeatureCollection',
    features: boundaryFeatures,
  };

  return boundaryFeatureCollection;
}

/**
 * Retrieves and validates every available national-park boundary from the
 * backend weather cache.
 *
 * @returns A validated GeoJSON feature collection ready for the map source.
 * @throws An `Error` when the request fails or its response is invalid.
 */
export async function getNationalParkBoundaries(): Promise<NationalParkBoundaryFeatureCollection> {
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

  const boundaryFeatureCollection =
    createBoundaryFeatureCollection(nationalParks);

  return boundaryFeatureCollection;
}
