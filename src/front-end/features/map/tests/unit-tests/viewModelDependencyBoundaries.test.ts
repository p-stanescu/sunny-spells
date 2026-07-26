import { describe, expect, it } from 'vitest';

const viewModelSources = import.meta.glob(
  '../../map-lifecycle/**/view-models/*.ts',
  {
    eager: true,
    import: 'default',
    query: '?raw',
  },
);

describe('map view-model dependency boundaries', () => {
  it('keeps the view-model layer independent of MapLibre', () => {
    Object.entries(viewModelSources).forEach(([fileName, source]) => {
      expect(source, fileName).toBeTypeOf('string');
      expect(source, fileName).not.toContain('maplibre-gl');
    });
  });
});
