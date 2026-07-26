import { describe, expect, it } from 'vitest';

const weatherPointPresentationSources = import.meta.glob(
  '../../data-layer-presentation/weather-points/**/*.ts',
  {
    eager: true,
    import: 'default',
    query: '?raw',
  },
);

describe('weather-point presentation dependency boundaries', () => {
  it('remains independent of React, MapLibre, runtime lifecycle, and boundaries', () => {
    Object.entries(weatherPointPresentationSources).forEach(
      ([fileName, source]) => {
        expect(source, fileName).toBeTypeOf('string');
        expect(source, fileName).not.toContain("from 'react'");
        expect(source, fileName).not.toContain('maplibre-gl');
        expect(source, fileName).not.toContain('map-runtime');
        expect(source, fileName).not.toContain('national-park-boundary');
      },
    );
  });
});
