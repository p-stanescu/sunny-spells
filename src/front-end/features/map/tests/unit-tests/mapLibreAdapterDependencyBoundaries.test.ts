import { describe, expect, it } from 'vitest';

const mapLifecycleAdapterSources = import.meta.glob(
  '../../map-runtime/adapters/map-libre/mapLibreMapLifecycleAdapter.ts',
  {
    eager: true,
    import: 'default',
    query: '?raw',
  },
);

const dataLayerLifecycleAdapterSources = import.meta.glob(
  '../../map-runtime/adapters/map-libre/mapLibreDataLayerLifecycleAdapter.ts',
  {
    eager: true,
    import: 'default',
    query: '?raw',
  },
);

/**
 * Verifies that one adapter does not depend on a component owned by the other
 * lifecycle reason.
 *
 * @param adapterSources - Raw source files within one MapLibre adapter.
 * @param forbiddenDependency - A dependency excluded from that adapter.
 * @returns `void`; Vitest expectations report any dependency violation.
 */
function expectAdapterExcludes(
  adapterSources: Record<string, unknown>,
  forbiddenDependency: string,
): void {
  Object.entries(adapterSources).forEach(([fileName, source]) => {
    expect(source, fileName).toBeTypeOf('string');
    expect(source, fileName).not.toContain(forbiddenDependency);
  });
}

describe('MapLibre adapter dependency boundaries', () => {
  it('keeps map lifecycle independent of application data layers', () => {
    expectAdapterExcludes(
      mapLifecycleAdapterSources,
      'data-layer-presentation',
    );
  });

  it('keeps data-layer lifecycle independent of base-map presentation', () => {
    expectAdapterExcludes(
      dataLayerLifecycleAdapterSources,
      'base-map-presentation',
    );
  });
});
