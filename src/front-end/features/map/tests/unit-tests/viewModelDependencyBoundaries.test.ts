import { describe, expect, it } from 'vitest';

const mapLibreIndependentSources = import.meta.glob(
  [
    '../../map-labels/*.ts',
    '../../map-lifecycle/**/view-models/*.ts',
    '../../national-park-boundary/*.ts',
    '../../temperature-points/**/*.ts',
  ],
  {
    eager: true,
    import: 'default',
    query: '?raw',
  },
);

describe('map feature dependency boundaries', () => {
  it('keeps feature logic and view models independent of MapLibre', () => {
    Object.entries(mapLibreIndependentSources).forEach(([fileName, source]) => {
      expect(source, fileName).toBeTypeOf('string');
      expect(source, fileName).not.toContain('maplibre-gl');
    });
  });
});
