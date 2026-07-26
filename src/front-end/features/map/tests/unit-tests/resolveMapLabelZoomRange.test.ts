import { describe, expect, it } from 'vitest';

import { resolveMapLabelZoomRange } from '../../base-map-presentation/map-labels/utilities/resolveMapLabelZoomRange.ts';

describe('resolveMapLabelZoomRange', () => {
  it('uses the configured minimum and maximum zoom levels', () => {
    const zoomRange = resolveMapLabelZoomRange({
      minZoom: 5,
      maxZoom: 18,
    });

    expect(zoomRange).toEqual({
      minimumZoom: 5,
      maximumZoom: 18,
    });
  });

  it('uses the complete map zoom range when limits are not configured', () => {
    const zoomRange = resolveMapLabelZoomRange({});

    expect(zoomRange).toEqual({
      minimumZoom: 0,
      maximumZoom: 24,
    });
  });
});
