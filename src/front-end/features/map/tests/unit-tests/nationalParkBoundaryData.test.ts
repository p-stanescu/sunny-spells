import { describe, expect, it } from 'vitest';
import boundaries from '../../national-park-boundary/display-national-parks/nationalParkBoundaries.json' with { type: 'json' };
import { nationalParkBoundaryPropertiesConfiguration } from '../../national-park-boundary/display-national-parks/nationalParkBoundariesConfiguration.ts';

describe('national park boundary data', () => {
  it('contains valid closed polygon rings for every configured park', () => {
    expect(Object.keys(boundaries).sort()).toEqual(
      Object.keys(nationalParkBoundaryPropertiesConfiguration).sort(),
    );

    for (const geometry of Object.values(boundaries)) {
      expect(['Polygon', 'MultiPolygon']).toContain(geometry.type);

      let polygons: number[][][][];

      if (geometry.type === 'Polygon') {
        polygons = [geometry.coordinates as number[][][]];
      } else {
        polygons = geometry.coordinates as number[][][][];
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
