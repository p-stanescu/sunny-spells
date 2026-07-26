import { describe, expect, it } from 'vitest';

const boundaryPresentationSources = import.meta.glob(
  '../../data-layer-presentation/national-park-boundary/**/*.ts',
  {
    eager: true,
    import: 'default',
    query: '?raw',
  },
);

describe('boundary presentation dependency boundaries', () => {
  it('remains independent of React, MapLibre, runtime lifecycle, and temperature points', () => {
    Object.entries(boundaryPresentationSources).forEach(
      ([fileName, source]) => {
        expect(source, fileName).toBeTypeOf('string');
        expect(source, fileName).not.toContain("from 'react'");
        expect(source, fileName).not.toContain('maplibre-gl');
        expect(source, fileName).not.toContain('map-runtime');
        expect(source, fileName).not.toContain('weather-points');
      },
    );
  });
});
