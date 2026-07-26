import { describe, expect, it } from 'vitest';

const baseMapLabelPresentationSources = import.meta.glob(
  '../../base-map-presentation/map-labels/**/*.ts',
  {
    eager: true,
    import: 'default',
    query: '?raw',
  },
);

const boundaryPresentationSources = import.meta.glob(
  '../../data-layer-presentation/national-park-boundary/**/*.ts',
  {
    eager: true,
    import: 'default',
    query: '?raw',
  },
);

const weatherPointPresentationSources = import.meta.glob(
  '../../data-layer-presentation/weather-points/**/*.ts',
  {
    eager: true,
    import: 'default',
    query: '?raw',
  },
);

/**
 * Verifies the dependencies shared by every independently releasable map
 * presentation component.
 *
 * @param presentationSources - Raw source files within one presentation component.
 * @param siblingComponentName - A sibling component forbidden from the sources.
 * @returns `void`; Vitest expectations report any dependency violation.
 */
function expectIndependentPresentation(
  presentationSources: Record<string, unknown>,
  siblingComponentName: string,
): void {
  Object.entries(presentationSources).forEach(([fileName, source]) => {
    expect(source, fileName).toBeTypeOf('string');
    expect(source, fileName).not.toContain("from 'react'");
    expect(source, fileName).not.toContain('maplibre-gl');
    expect(source, fileName).not.toContain('map-runtime');
    expect(source, fileName).not.toContain(siblingComponentName);
  });
}

describe('map presentation dependency boundaries', () => {
  it('keeps base-map labels independent of data-layer presentations', () => {
    expectIndependentPresentation(
      baseMapLabelPresentationSources,
      'data-layer-presentation',
    );
  });

  it('keeps boundaries independent of weather-point presentation', () => {
    expectIndependentPresentation(
      boundaryPresentationSources,
      'weather-points',
    );
  });

  it('keeps weather points independent of boundary presentation', () => {
    expectIndependentPresentation(
      weatherPointPresentationSources,
      'national-park-boundary',
    );
  });
});
