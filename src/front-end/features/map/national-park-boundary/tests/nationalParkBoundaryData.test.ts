import type { MultiPolygon } from 'geojson';
import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { nationalParks } from '../../../../../back-end/application/geo-location-data/national-parks/nationalParks.ts';
import boundaries from '../nationalParkBoundaries.json' with { type: 'json' };

const coordinatePrecisionInDegrees = 0.000001;

const positionSchema = z.tuple([
  z.number().min(-180).max(180).multipleOf(coordinatePrecisionInDegrees),
  z.number().min(-90).max(90).multipleOf(coordinatePrecisionInDegrees),
]);

const polygonCoordinatesSchema = z.array(z.array(positionSchema).min(4)).min(1);

const boundaryGeometrySchema = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('Polygon'),
    coordinates: polygonCoordinatesSchema,
  }),
  z.object({
    type: z.literal('MultiPolygon'),
    coordinates: z.array(polygonCoordinatesSchema).min(1),
  }),
]);

const boundaryFeatureCollectionSchema = z.object({
  type: z.literal('FeatureCollection'),
  features: z.array(
    z.object({
      type: z.literal('Feature'),
      properties: z.object({ id: z.string(), name: z.string() }),
      geometry: boundaryGeometrySchema,
    }),
  ),
});

describe('national park boundary data', () => {
  it('contains one named GeoJSON feature for every authored national park', () => {
    const actualFeatureCollection =
      boundaryFeatureCollectionSchema.parse(boundaries);

    const actualParkProperties = actualFeatureCollection.features.map(
      ({ properties }) => properties,
    );

    const expectedParkProperties = Object.values(nationalParks).map(
      ({ id, name }) => ({ id, name }),
    );

    expect(actualParkProperties).toHaveLength(expectedParkProperties.length);
    expect(actualParkProperties).toEqual(
      expect.arrayContaining(expectedParkProperties),
    );
  });

  it('keeps every polygon ring closed after rounding to six decimal places', () => {
    const actualFeatureCollection =
      boundaryFeatureCollectionSchema.parse(boundaries);

    const actualPolygons: MultiPolygon['coordinates'] =
      actualFeatureCollection.features.flatMap(({ geometry }) => {
        if (geometry.type === 'Polygon') {
          return [geometry.coordinates];
        }

        return geometry.coordinates;
      });

    const actualRings = actualPolygons.flat();

    for (const actualRing of actualRings) {
      expect(actualRing[0]).toEqual(actualRing.at(-1));
    }
  });
});
