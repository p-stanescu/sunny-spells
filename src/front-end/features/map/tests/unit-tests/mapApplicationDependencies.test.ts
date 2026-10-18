import { describe, expect, it } from 'vitest';

const applicationSources = import.meta.glob(
  [
    '../../national-park-boundary/display-national-parks/**/*.ts',
    '../../temperature-points/display-temperatures/**/*.ts',
    '../../navigate-map/**/*.ts',
    '../../map-session/**/*.ts',
  ],
  { eager: true, import: 'default', query: '?raw' },
);

describe('map application dependency boundaries', () => {
  it('should keep application responsibilities independent of React and rendering adapters', () => {
    expect(Object.keys(applicationSources).length).toBeGreaterThan(0);
    for (const [file, source] of Object.entries(applicationSources)) {
      expect(source, file).toBeTypeOf('string');
      expect(source, file).not.toMatch(/from\s+['"]react/);
      expect(source, file).not.toContain('maplibre-gl');
      expect(source, file).not.toMatch(
        /from\s+['"][^'"]*(?:adapters|presentation)\//,
      );
    }
  });
});
