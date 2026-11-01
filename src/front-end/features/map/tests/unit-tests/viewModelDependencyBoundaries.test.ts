import { describe, expect, it } from 'vitest';

const mapLibreIndependentSources = import.meta.glob(
  [
    '../../presentation/hooks/*.ts',
    '../../national-park-boundary/*.ts',
    '../../temperature-points/**/*.ts',
    // Application dependency tests already cover these files.
    '!../../temperature-points/display-temperatures/**/*.ts',
  ],
  {
    eager: true,
    import: 'default',
    query: '?raw',
  },
);

describe('map feature dependency boundaries', () => {
  it('keeps feature logic and view models independent of MapLibre', () => {
    expect(Object.keys(mapLibreIndependentSources).length).toBeGreaterThan(0);
    Object.entries(mapLibreIndependentSources).forEach(([fileName, source]) => {
      expect(source, fileName).toBeTypeOf('string');
      expect(source, fileName).not.toContain('maplibre-gl');
    });
  });
});
