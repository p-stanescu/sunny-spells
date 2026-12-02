import type { MultiPolygon, Polygon } from 'geojson';
import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import boundaries from '../nationalParkBoundaries.json' with { type: 'json' };
import { nationalParkBoundaryPropertiesConfiguration } from '../nationalParkBoundariesConfiguration.ts';

// Validate the raw JSON before treating its coordinates as GeoJSON geometry.
const coordinatePrecisionInDegrees = 0.000001;

const coordinateSchema = z.number().multipleOf(coordinatePrecisionInDegrees);

const polygonCoordinatesSchema = z.array(z.array(z.array(coordinateSchema)));

const boundaryGeometrySchema = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('Polygon'),
    coordinates: polygonCoordinatesSchema,
  }),
  z.object({
    type: z.literal('MultiPolygon'),
    coordinates: z.array(polygonCoordinatesSchema),
  }),
]);

describe('national park boundary data', () => {
  it('contains valid closed polygon rings for every configured park', () => {
    expect(Object.keys(boundaries).sort()).toEqual(
      Object.keys(nationalParkBoundaryPropertiesConfiguration).sort(),
    );

    for (const boundary of Object.values(boundaries)) {
      const geometry: Polygon | MultiPolygon =
        boundaryGeometrySchema.parse(boundary);

      let polygons: MultiPolygon['coordinates'];

      if (geometry.type === 'Polygon') {
        polygons = [geometry.coordinates];
      } else {
        polygons = geometry.coordinates;
      }

      expect(polygons.length).toBeGreaterThan(0);

      for (const polygon of polygons) {
        expect(polygon.length).toBeGreaterThan(0);

        for (const ring of polygon) {
          expect(ring.length).toBeGreaterThanOrEqual(4);
          expect(ring[0]).toEqual(ring.at(-1));

          for (const position of ring) {
            expect(position).toHaveLength(2);
            const [longitude, latitude] = position;

            expect(Number.isFinite(longitude)).toBe(true);
            expect(Number.isFinite(latitude)).toBe(true);
            expect(Math.abs(longitude)).toBeLessThanOrEqual(180);
            expect(Math.abs(latitude)).toBeLessThanOrEqual(90);
          }
        }
      }
    }
  });
});
