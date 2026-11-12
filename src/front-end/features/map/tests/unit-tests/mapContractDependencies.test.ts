import { describe, expect, it } from 'vitest';

const contracts = import.meta.glob(
  [
    '../../presentation/types/*.ts',
    '../../national-park-boundary/types/*.ts',
    '../../temperature-points/types/*.ts',
  ],
  { eager: true, import: 'default', query: '?raw' },
);

describe('map orchestration contracts', () => {
  it('defines contracts without depending on the adapter implementation or MapLibre', () => {
    expect(Object.keys(contracts).length).toBeGreaterThan(0);
    for (const [path, source] of Object.entries(contracts)) {
      expect(source, path).not.toContain('adapters/');
      expect(source, path).not.toContain('maplibre-gl');
    }
  });
});
