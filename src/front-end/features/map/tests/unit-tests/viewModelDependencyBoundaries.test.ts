import { describe, expect, it } from 'vitest';

const mapLibreIndependentSources = import.meta.glob(
  [
    '../../presentation/hooks/*.ts',
    '../../national-park-boundary/*.ts',
    '../../temperature-points/**/*.ts',
    // Application logic and contracts have their own dependency checks.
    '!../../temperature-points/display-temperatures/**/*.ts',
    '!../../temperature-points/types/*.ts',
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
